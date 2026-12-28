create or replace function public.admin_list_messages(p_limit integer default 200)
returns table(id bigint, sender_name text, receiver_name text, body text, created_at timestamptz)
language plpgsql stable security definer set search_path = public as $$
begin
  if not public.is_admin() then raise exception 'admin only'; end if;
  return query select m.id, coalesce(s.username,s.name), coalesce(r.username,r.name), m.body, m.created_at
    from direct_messages m
    left join profiles s on s.id = m.sender
    left join profiles r on r.id = m.receiver
    order by m.created_at desc limit least(greatest(p_limit,1),500);
end $$;
revoke all on function public.admin_list_messages(integer) from public, anon;
grant execute on function public.admin_list_messages(integer) to authenticated;
