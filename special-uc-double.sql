-- Special UC Packs: UC double, price same. Supabase SQL Editor mein ek baar run karein.
-- Purani rows rehne di hain, taaki deploy hone tak live site chalti rahe.
insert into public.price_list (name, price)
select v.new_name, p.price
from (values
  ('Special UC Pack 1800 UC',  'Special UC Pack 3600 UC'),
  ('Special UC Pack 4500 UC',  'Special UC Pack 9000 UC'),
  ('Special UC Pack 36000 UC', 'Special UC Pack 72000 UC')
) as v(old_name, new_name)
join public.price_list p on p.name = v.old_name
where not exists (select 1 from public.price_list x where x.name = v.new_name);
