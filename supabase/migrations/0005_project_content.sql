-- Rich page content for each project: SEO title/description, page headline, content sections and FAQs.
-- Public data only (same visibility rules as the rest of projects). No private data belongs here.
alter table public.projects
  add column if not exists headline text,
  add column if not exists meta_title text,
  add column if not exists meta_description text,
  add column if not exists content jsonb not null default '[]'::jsonb,
  add column if not exists faqs jsonb not null default '[]'::jsonb;

alter table public.projects
  add constraint projects_content_is_array check (jsonb_typeof(content) = 'array'),
  add constraint projects_faqs_is_array check (jsonb_typeof(faqs) = 'array'),
  add constraint projects_meta_title_len check (meta_title is null or char_length(meta_title) <= 120),
  add constraint projects_meta_description_len check (meta_description is null or char_length(meta_description) <= 320),
  add constraint projects_headline_len check (headline is null or char_length(headline) <= 200);
