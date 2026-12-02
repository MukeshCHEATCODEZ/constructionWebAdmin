import { createAdminSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { SEED_LEADS } from "@/lib/seed-data";
import { LeadsManager } from "@/components/admin/LeadsManager";
import type { Lead } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage() {
  let leads: Lead[] = SEED_LEADS;

  if (isSupabaseServerConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const supabase = createAdminSupabaseClient();
    const { data } = await supabase
      .from("leads")
      .select("*")
      .order("created_at", { ascending: false });
    leads = (data as Lead[]) || [];
  }

  return <LeadsManager initialLeads={leads} />;
}
