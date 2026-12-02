import { createAdminSupabaseClient, isSupabaseServerConfigured } from "@/lib/supabase/server";
import { SEED_PROJECTS } from "@/lib/seed-data";
import { ProjectsManager } from "@/components/admin/ProjectsManager";
import type { Project } from "@/types";

export const dynamic = "force-dynamic";

export default async function AdminProjectsPage() {
  let projects: Project[] = SEED_PROJECTS;

  if (isSupabaseServerConfigured() && process.env.SUPABASE_SERVICE_ROLE_KEY) {
    const supabase = createAdminSupabaseClient();
    const { data } = await supabase
      .from("projects")
      .select("*")
      .order("display_order", { ascending: true })
      .order("created_at", { ascending: false });
    projects = (data as Project[]) || [];
  }

  return <ProjectsManager initialProjects={projects} />;
}
