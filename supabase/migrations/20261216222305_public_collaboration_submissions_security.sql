-- Make the public collaboration view obey each requester's RLS policy.
-- Public contact details remain available only when the author explicitly opts in.
-- The private helper is not in the exposed PostgREST schema.

CREATE OR REPLACE FUNCTION private.public_collaboration_submission_contact(p_submission_id uuid)
RETURNS TABLE (
  contact_name text,
  contact_email text,
  contact_whatsapp text
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $function$
  SELECT
    CASE WHEN s.contact_public THEN s.contact_name ELSE NULL END,
    CASE WHEN s.contact_public THEN s.contact_email ELSE NULL END,
    CASE WHEN s.contact_public THEN s.contact_whatsapp ELSE NULL END
  FROM public.collaboration_submissions AS s
  WHERE s.id = p_submission_id
    AND s.status = 'approved';
$function$;

REVOKE ALL ON FUNCTION private.public_collaboration_submission_contact(uuid) FROM PUBLIC;
GRANT USAGE ON SCHEMA private TO anon, authenticated;
GRANT EXECUTE ON FUNCTION private.public_collaboration_submission_contact(uuid) TO anon, authenticated;

-- Anonymous visitors may read only the public, non-contact fields on approved rows.
-- RLS on collaboration_submissions continues to enforce status = 'approved'.
REVOKE ALL PRIVILEGES ON TABLE public.collaboration_submissions FROM anon;
REVOKE SELECT (
  id, author_id, kind, title, summary, details, category, preview,
  learning_notes, contact_name, contact_email, contact_whatsapp,
  contact_public, status, created_at, updated_at, readiness_score
) ON TABLE public.collaboration_submissions FROM anon;
GRANT SELECT (
  id, kind, title, summary, details, category, preview,
  learning_notes, contact_public, status, created_at, readiness_score
) ON TABLE public.collaboration_submissions TO anon;

CREATE OR REPLACE VIEW public.public_collaboration_submissions
WITH (security_invoker = true)
AS
SELECT
  s.id,
  s.kind,
  s.title,
  s.summary,
  s.details,
  s.category,
  s.preview,
  s.learning_notes,
  contact.contact_name,
  contact.contact_email,
  contact.contact_whatsapp,
  s.contact_public,
  s.created_at,
  s.readiness_score
FROM public.collaboration_submissions AS s
LEFT JOIN LATERAL private.public_collaboration_submission_contact(s.id) AS contact ON true
WHERE s.status = 'approved';

REVOKE ALL PRIVILEGES ON TABLE public.public_collaboration_submissions FROM anon;
GRANT SELECT ON TABLE public.public_collaboration_submissions TO anon, authenticated;

COMMENT ON FUNCTION private.public_collaboration_submission_contact(uuid)
IS 'Returns contact fields only for approved collaboration submissions explicitly marked contact_public; kept in the private schema.';
