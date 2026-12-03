-- [T83] 숫자야구·좌표 해전: 판돈을 학생이 직접 정해요(0~최대 판돈 사이 아무 자연수, 하 단계는 30까지).
-- 선생님 최대 판돈은 0~100까지 고를 수 있고, 아직 설정하지 않은 반은 100이에요.
-- Supabase SQL Editor에서 이 파일 전체를 한 번만 실행하면 돼요.

alter table public.hg_class_settings alter column bb_max set default 100;
-- 예전 기본값 20이 그대로 저장된 반은 100으로 올려요(선생님 화면에서 언제든 다시 낮출 수 있어요)
update public.hg_class_settings set bb_max = 100 where bb_max = 20;

-- 그 학생 반의 숫자야구 설정 (켜짐, 최대 판돈)
create or replace function public.hg_bb_conf(p_sid text, out bb_on boolean, out bb_max int)
language plpgsql stable security definer set search_path = public, extensions as $$
begin
  select coalesce(cs.bb_on, true), coalesce(cs.bb_max, 100) into bb_on, bb_max
    from public.hg_students s left join public.hg_class_settings cs on cs.grade = s.grade and cs.klass = s.klass
   where s.sid = p_sid;
  bb_on := coalesce(bb_on, true); bb_max := coalesce(bb_max, 100);
end $$;

drop function if exists public.hg_bb_create(text, int, int);
create or replace function public.hg_bb_create(p_token text, p_stake int, p_digits int default 3, p_lv text default null) returns json
language plpgsql volatile security definer set search_path = public, extensions as $$
declare v_sid text; c record; v_avail int; v_code text; v_id bigint; v_play bigint; i int; v_d int;
begin
  v_sid := public.hg_sid_of(p_token);
  select * into c from public.hg_bb_conf(v_sid);
  if not c.bb_on then return json_build_object('ok', false, 'msg', '선생님이 지금은 숫자야구를 꺼 두었어요.'); end if;
  if p_stake is null or p_stake < 0 or p_stake > 100 then return json_build_object('ok', false, 'msg', '판돈은 0부터 100까지의 자연수로 정해 주세요.'); end if;
  if p_stake > c.bb_max then return json_build_object('ok', false, 'msg', format('지금은 판돈을 %s포인트까지만 걸 수 있어요.', c.bb_max)); end if;
  if p_lv is not null and p_lv not in ('easy', 'mid', 'mh', 'hard') then return json_build_object('ok', false, 'msg', '난이도를 다시 골라 주세요.'); end if;
  if p_lv = 'easy' and p_stake > 30 then return json_build_object('ok', false, 'msg', '하 단계는 30포인트까지만 걸 수 있어요.'); end if;
  v_d := case when p_lv = 'easy' then 2 when p_lv is not null then 3 when p_digits = 4 then 4 else 3 end;
  if public.hg_bb_today(v_sid) >= 10 then return json_build_object('ok', false, 'msg', '오늘은 숫자야구를 10판 다 했어요. 내일 또 해요!'); end if;
  v_avail := public.hg_bb_avail(v_sid);
  if p_stake > v_avail then return json_build_object('ok', false, 'msg', format('쓸 수 있는 포인트가 %s점이라 %s점을 걸 수 없어요.', greatest(v_avail, 0), p_stake)); end if;
  select id into v_play from public.hg_bb_games where status = 'playing' and (host_sid = v_sid or guest_sid = v_sid) limit 1;
  if v_play is not null then return json_build_object('ok', false, 'msg', '진행 중인 경기가 있어요.', 'game', v_play); end if;
  update public.hg_bb_games set status = 'cancelled', reason = 'replaced', updated_at = now()
   where status in ('waiting', 'setup') and (host_sid = v_sid or guest_sid = v_sid);
  for i in 1 .. 30 loop
    v_code := (1000 + floor(random() * 9000))::int::text;
    exit when not exists (select 1 from public.hg_bb_games where code = v_code and status in ('waiting', 'setup', 'playing'));
  end loop;
  insert into public.hg_bb_games (code, host_sid, stake, digits, lv) values (v_code, v_sid, p_stake, v_d, p_lv)
  returning id into v_id;
  return json_build_object('ok', true, 'game', v_id, 'code', v_code);
end $$;

-- 교사: 반의 숫자야구 기록과 설정
create or replace function public.hg_t_bb(p_token text, p_grade int, p_klass int) returns json
language plpgsql stable security definer set search_path = public, extensions as $$
declare v_on boolean; v_max int; v_games json; v_students json; v_active int; v_today int;
begin
  perform public.hg_require_teacher(p_token);
  select coalesce(bb_on, true), coalesce(bb_max, 100) into v_on, v_max from public.hg_class_settings where grade = p_grade and klass = p_klass;
  v_on := coalesce(v_on, true); v_max := coalesce(v_max, 100);
  with mem as (select sid from public.hg_students where grade = p_grade and klass = p_klass),
       gs as (select g.* from public.hg_bb_games g where g.host_sid in (select sid from mem) or g.guest_sid in (select sid from mem))
  select (select count(*) from gs where status in ('setup', 'playing')),
         (select count(*) from gs where status <> 'cancelled' and (created_at at time zone 'Asia/Seoul')::date = (now() at time zone 'Asia/Seoul')::date),
         (select coalesce(json_agg(x order by x.id desc), '[]'::json) from (
            select gs.id, gs.created_at as at, gs.status, gs.stake, gs.digits, gs.winner, gs.reason, gs.round,
                   (select json_build_object('grade', grade, 'klass', klass, 'num', num) from public.hg_students where sid = gs.host_sid) as host,
                   (select json_build_object('grade', grade, 'klass', klass, 'num', num) from public.hg_students where sid = gs.guest_sid) as guest
              from gs order by gs.id desc limit 40) x)
    into v_active, v_today, v_games;
  select coalesce(json_agg(json_build_object('num', s.num, 'games', t.games, 'w', t.w, 'l', t.l, 'd', t.d,
           'net', (select coalesce(sum(delta), 0) from public.hg_bb_ledger l where l.sid = s.sid)) order by s.num), '[]'::json) into v_students
    from public.hg_students s
    join lateral (select count(*) as games,
                         count(*) filter (where (winner = 'host' and host_sid = s.sid) or (winner = 'guest' and guest_sid = s.sid)) as w,
                         count(*) filter (where (winner = 'guest' and host_sid = s.sid) or (winner = 'host' and guest_sid = s.sid)) as l,
                         count(*) filter (where winner = 'draw') as d
                    from public.hg_bb_games g where g.status = 'done' and (g.host_sid = s.sid or g.guest_sid = s.sid)) t on t.games > 0
   where s.grade = p_grade and s.klass = p_klass;
  return json_build_object('on', v_on, 'max', v_max, 'active', v_active, 'today', v_today, 'games', v_games, 'students', v_students);
end $$;

create or replace function public.hg_t_bb_set(p_token text, p_grade int, p_klass int, p_on boolean, p_max int) returns json
language plpgsql volatile security definer set search_path = public, extensions as $$
begin
  perform public.hg_require_teacher(p_token);
  if p_grade not between 1 and 3 or p_klass not between 1 and 20 or p_max is null or p_max not between 0 and 100 then
    raise exception '최대 판돈은 0부터 100까지로 정해 주세요.';
  end if;
  insert into public.hg_class_settings (grade, klass, bb_on, bb_max) values (p_grade, p_klass, coalesce(p_on, true), p_max)
  on conflict (grade, klass) do update set bb_on = excluded.bb_on, bb_max = excluded.bb_max;
  return json_build_object('ok', true);
end $$;

-- 좌표 해전 방 만들기 (좌표해전 SQL을 아직 안 돌렸어도 이 부분은 미리 만들어 둬도 괜찮아요)
create or replace function public.hg_sea_create(p_token text, p_stake int, p_lv text) returns json
language plpgsql volatile security definer set search_path = public, extensions as $$
declare v_sid text; c record; v_avail int; v_code text; v_id bigint; v_play bigint; i int;
begin
  v_sid := public.hg_sid_of(p_token);
  select * into c from public.hg_bb_conf(v_sid);
  if not c.bb_on then return json_build_object('ok', false, 'msg', '선생님이 지금은 대결 게임을 꺼 두었어요.'); end if;
  if p_lv is null or p_lv not in ('easy', 'mid', 'hard') then return json_build_object('ok', false, 'msg', '난이도를 다시 골라 주세요.'); end if;
  if p_stake is null or p_stake < 0 or p_stake > 100 then return json_build_object('ok', false, 'msg', '판돈은 0부터 100까지의 자연수로 정해 주세요.'); end if;
  if p_stake > c.bb_max then return json_build_object('ok', false, 'msg', format('지금은 판돈을 %s포인트까지만 걸 수 있어요.', c.bb_max)); end if;
  if p_lv = 'easy' and p_stake > 30 then return json_build_object('ok', false, 'msg', '하 단계는 30포인트까지만 걸 수 있어요.'); end if;
  if public.hg_sea_today(v_sid) >= 10 then return json_build_object('ok', false, 'msg', '오늘은 좌표 해전을 10판 다 했어요. 내일 또 해요!'); end if;
  v_avail := public.hg_bb_avail(v_sid);
  if p_stake > v_avail then return json_build_object('ok', false, 'msg', format('쓸 수 있는 포인트가 %s점이라 %s점을 걸 수 없어요.', greatest(v_avail, 0), p_stake)); end if;
  select id into v_play from public.hg_sea_games where status = 'playing' and (host_sid = v_sid or guest_sid = v_sid) limit 1;
  if v_play is not null then return json_build_object('ok', false, 'msg', '진행 중인 경기가 있어요.', 'game', v_play); end if;
  update public.hg_sea_games set status = 'cancelled', reason = 'replaced', updated_at = now()
   where status in ('waiting', 'setup') and (host_sid = v_sid or guest_sid = v_sid);
  for i in 1 .. 30 loop
    v_code := (1000 + floor(random() * 9000))::int::text;
    exit when not exists (select 1 from public.hg_sea_games where code = v_code and status in ('waiting', 'setup', 'playing'));
  end loop;
  insert into public.hg_sea_games (code, host_sid, stake, lv) values (v_code, v_sid, p_stake, p_lv) returning id into v_id;
  return json_build_object('ok', true, 'game', v_id, 'code', v_code);
end $$;
