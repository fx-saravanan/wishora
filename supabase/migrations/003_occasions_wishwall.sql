-- Wishoraa v2.1 — occasions & public Wish Wall.

alter table public.greetings add column if not exists occasion text not null default 'new-year';
alter table public.greetings add column if not exists published boolean not null default false;

do $$ begin
  if not exists (select 1 from pg_constraint where conname = 'greetings_occasion_check') then
    alter table public.greetings add constraint greetings_occasion_check check (
      occasion in ('new-year','birthday','valentine','christmas','diwali','eid','mothers-day','fathers-day','anniversary','friendship','graduation')
    );
  end if;
end $$;
