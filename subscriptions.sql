-- Subscription prices live in site_settings (key 'subscriptions'), admin-only write (existing RLS).
-- This teaches order_total the label "Subscription: <App> (<Duration>) x<Qty>" so the server checks the price.
create or replace function public.sub_total(p_item text) returns integer
language plpgsql stable security definer set search_path to 'public' as $fn$
declare m text[]; v jsonb; amt text;
begin
  m := regexp_match(p_item, '^Subscription: (.+) \(([^()]+)\) x([1-9]|10)$');
  if m is null then return null; end if;
  select value -> m[1] into v from site_settings where key = 'subscriptions';
  amt := v ->> 'amount';
  if amt is null or amt !~ '^[0-9]{1,6}$' or (v ->> 'duration') is distinct from m[2] then return null; end if;
  return nullif(amt::int * m[3]::int, 0);
end $fn$;

do $do$
declare d text := pg_get_functiondef('public.order_total(text)'::regprocedure);
  guard constant text := 'if p_item is null or length(p_item)>1000 then return null; end if;';
begin
  if position('sub_total' in d) > 0 then return; end if;
  if position(guard in d) = 0 then raise exception 'order_total changed, add the Subscription branch by hand'; end if;
  execute replace(d, guard, guard || E'\n  if p_item like ''Subscription: %'' then return sub_total(p_item); end if;');
end $do$;
