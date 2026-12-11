-- 한 걸음 수학 · 교사가 오늘의 계산 주제 정하기 (T137)
-- 선생님이 기초 연산 주제 하나를 반 전체 · 방과후 반 · 학생 한 명에게 기간을 정해 지정해요.
-- 기간 안이면 그 학생의 오늘의 계산 '집중할 칸'이 지정 주제가 돼요. 학생 한 명 지정 > 방과후 반 > 반 전체.
--
-- ⚠ 아직 서버에 적용하지 않았어요(선생님 확인 · Antigravity 검토 뒤 SQL Editor에서 실행).
-- schema.sql · group.sql을 실행한 서버라면 이 파일만 붙여 넣고 Run 하세요. 여러 번 실행해도 괜찮아요.

create table if not exists public.hg_calc_assign (
  id         bigint generated always as identity primary key,
  topic      text not null check (char_length(topic) between 1 and 20),
  target     text not null check (target ~ '^(c:[1-3]-[0-9]{1,2}|g:[0-9]+|s:[1-3]-[0-9]{1,2}-[0-9]{1,2})$'),
  d_from     date not null,
  d_to       date not null,
  created_at timestamptz not null default now(),
  check (d_to >= d_from and d_to - d_from <= 120)
);
create index if not exists hg_calc_assign_to on public.hg_calc_assign (d_to);
alter table public.hg_calc_assign enable row level security;
revoke all on public.hg_calc_assign from anon, authenticated;

-- 교사: 지정 목록(끝난 지 30일이 안 된 것)
create or replace function public.hg_calc_assign_list(p_token text) returns json
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  perform public.hg_require_teacher(p_token);
  return coalesce((select json_agg(json_build_object('id', a.id, 'tid', a.topic, 'to', a.target, 'from', a.d_from, 'until', a.d_to) order by a.d_from desc, a.id desc)
    from public.hg_calc_assign a where a.d_to >= current_date - 30), '[]'::json);
end $$;

-- 교사: 지정하기(p_id null) · 지우기(p_del = true)
create or replace function public.hg_calc_assign_set(p_token text, p_id bigint, p_tid text, p_to text, p_from date, p_until date, p_del boolean default false) returns json
language plpgsql volatile security definer set search_path = public, extensions as $$
declare v_id bigint;
begin
  perform public.hg_require_teacher(p_token);
  if p_del then
    delete from public.hg_calc_assign where id = p_id;
    return json_build_object('ok', true);
  end if;
  if (select count(*) from public.hg_calc_assign where d_to >= current_date) >= 200 then raise exception '지정은 한 번에 200개까지 둘 수 있어요.'; end if;
  insert into public.hg_calc_assign (topic, target, d_from, d_to) values (p_tid, p_to, p_from, p_until) returning id into v_id;
  return json_build_object('ok', true, 'id', v_id);
end $$;

-- 학생: 오늘 나에게 해당하는 지정(학생 > 방과후 반 > 반, 같은 종류면 나중에 시작한 것)
create or replace function public.hg_calc_assign_mine(p_token text) returns json
language plpgsql stable security definer set search_path = public, extensions as $$
declare v_sid text := public.hg_sid_of(p_token); s public.hg_students; r json;
begin
  select * into s from public.hg_students where sid = v_sid;
  select json_build_object('id', a.id, 'tid', a.topic, 'to', a.target, 'from', a.d_from, 'until', a.d_to) into r
    from public.hg_calc_assign a
    where current_date between a.d_from and a.d_to
      and (a.target = 's:' || v_sid
        or a.target = 'c:' || s.grade || '-' || s.klass
        or a.target in (select 'g:' || m.gid from public.hg_group_members m where m.sid = v_sid))
    order by case left(a.target, 1) when 's' then 0 when 'g' then 1 else 2 end, a.d_from desc, a.id desc
    limit 1;
  return coalesce(r, 'null'::json);
end $$;

revoke execute on function public.hg_calc_assign_list(text), public.hg_calc_assign_set(text, bigint, text, text, date, date, boolean), public.hg_calc_assign_mine(text) from public;
grant execute on function public.hg_calc_assign_list(text), public.hg_calc_assign_set(text, bigint, text, text, date, date, boolean), public.hg_calc_assign_mine(text) to anon, authenticated;
