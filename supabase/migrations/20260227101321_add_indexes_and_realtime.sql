-- ============================================
-- INDEXES FOR PERFORMANCE
-- ============================================
create index if not exists idx_posts_category on public.posts(category);
create index if not exists idx_posts_author on public.posts(author_id);
create index if not exists idx_posts_created on public.posts(created_at desc);
create index if not exists idx_comments_post on public.comments(post_id);
create index if not exists idx_likes_post on public.likes(post_id);
create index if not exists idx_likes_user on public.likes(user_id);

-- ============================================
-- ENABLE REALTIME
-- ============================================
do $$
begin
  begin
    alter publication supabase_realtime add table public.posts;
  exception when others then null;
  end;
  begin
    alter publication supabase_realtime add table public.comments;
  exception when others then null;
  end;
  begin
    alter publication supabase_realtime add table public.likes;
  exception when others then null;
  end;
end $$;