let clientPromise;

export function getSupabaseClient(options) {
  if (!clientPromise) {
    clientPromise = import("@supabase/supabase-js").then(({ createClient }) =>
      createClient(
        "https://hkgpicroicfhlvrisroj.supabase.co",
        "sb_publishable_x4zxO3WfEgmg7xTcVf1q1Q_xkgz8ckR",
        options
      )
    );
  }
  return clientPromise;
}
