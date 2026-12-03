-- [T86] 좌표 해전: 맞히지 않았는데 '맞음'이 뜨던 문제 고치기 (쏘기 함수만 바꿔요).
-- Supabase SQL Editor에서 이 파일 전체를 한 번 실행하면 돼요(여러 번 실행해도 괜찮아요).

create or replace function public.hg_sea_fire(p_token text, p_game bigint, p_x int, p_y int, p_where text default null) returns json
language plpgsql volatile security definer set search_path = public, extensions as $$
declare v_sid text; g public.hg_sea_games; v_me text; v_opp jsonb; v_res text := 'miss'; v_ship jsonb; sh jsonb; v_sunk jsonb; v_solved boolean := false;
begin
  v_sid := public.hg_sid_of(p_token);
  g := public.hg_sea_mine(v_sid, p_game);
  v_me := case when g.host_sid = v_sid then 'host' else 'guest' end;
  if g.status <> 'playing' then return json_build_object('ok', false, 'msg', '경기가 끝났어요.'); end if;
  if public.hg_bb_paused(g.host_sid, g.guest_sid) then return json_build_object('ok', false, 'msg', '선생님이 잠시 멈췄어요.'); end if;
  if g.turn <> v_me then return json_build_object('ok', false, 'msg', '상대 차례예요.'); end if;
  if p_x is null or p_y is null or abs(p_x) > public.hg_sea_n(g.lv) or abs(p_y) > public.hg_sea_n(g.lv) then
    return json_build_object('ok', false, 'msg', format('x, y는 −%s부터 %s까지예요.', public.hg_sea_n(g.lv), public.hg_sea_n(g.lv)));
  end if;
  if exists (select 1 from public.hg_sea_shots where game_id = g.id and who = v_me and x = p_x and y = p_y and res <> 'wrong') then
    return json_build_object('ok', false, 'msg', '이미 쏜 곳이에요. 다른 점을 골라요.');
  end if;
  if g.lv = 'hard' and (p_where is null or p_where <> public.hg_sea_where(p_x, p_y)) then
    v_res := 'wrong';
  else
    v_opp := case when v_me = 'host' then g.guest_ships else g.host_ships end;
    for sh in select value from jsonb_array_elements(v_opp) loop
      -- [T86] @> 는 순서·중복을 따지지 않아서 (2, 1)이 (1, 2) 배에, (2, 2)가 (2, 0) 배에 맞았어요. x, y를 하나씩 비교해요.
      if exists (select 1 from jsonb_array_elements(sh) c where (c ->> 0)::int = p_x and (c ->> 1)::int = p_y) then v_ship := sh; end if;
    end loop;
    if v_ship is not null then
      v_res := 'hit';
      -- 이 배의 다른 칸을 모두 맞혔으면 가라앉아요
      if not exists (select 1 from jsonb_array_elements(v_ship) c
                      where not ((c -> 0)::int = p_x and (c -> 1)::int = p_y)
                        and not exists (select 1 from public.hg_sea_shots s where s.game_id = g.id and s.who = v_me and s.res in ('hit', 'sunk')
                                         and s.x = (c -> 0)::int and s.y = (c -> 1)::int)) then
        v_res := 'sunk'; v_sunk := v_ship;
      end if;
    end if;
  end if;
  insert into public.hg_sea_shots (game_id, who, rnd, x, y, res, sunk) values (g.id, v_me, g.round, p_x, p_y, v_res, v_sunk);
  if v_me = 'host' then update public.hg_sea_games set host_to = 0 where id = g.id; else update public.hg_sea_games set guest_to = 0 where id = g.id; end if;
  v_solved := public.hg_sea_hits(g.id, v_me) >= public.hg_sea_total(v_opp);
  perform public.hg_sea_step(g.id, v_me, v_res <> 'wrong' and v_solved);
  return json_build_object('ok', true, 'res', v_res, 'where', case when v_res = 'wrong' then public.hg_sea_where(p_x, p_y) end, 'sunk', v_sunk);
end $$;

notify pgrst, 'reload schema';
