-- Setting the inbox passcode failed on the live site with "DELETE requires a WHERE
-- clause": Supabase's API refuses an unfiltered delete, even inside a function.
create or replace function public.lbsoy_inbox_setup(p_setup_token text, p_passcode text) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  if p_passcode is null or char_length(p_passcode) < 12 or octet_length(p_passcode) > 72 then
    raise exception 'passcode must be 12 to 72 characters';
  end if;
  update lbsoy.inbox_auth
     set passcode_hash = extensions.crypt(p_passcode, extensions.gen_salt('bf', 10)),
         setup_hash = null
   where setup_hash = encode(sha256(convert_to(p_setup_token, 'UTF8')), 'hex');
  if not found then return false; end if;
  delete from lbsoy.inbox_sessions where token_hash is not null;
  return true;
end;
$$;
