"use client";

import { useState } from "react";
import { Plus, Pencil, Trash2, CheckCircle2, AlertCircle } from "lucide-react";
import type { Project, ProjectCategory } from "@/types";
import { upsertProjectAction, deleteProjectAction } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { CloudinaryUploader, type UploadedImageMeta } from "@/components/admin/CloudinaryUploader";
import { getCloudinaryUrl } from "@/lib/cloudinary";

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function ProjectsManager({ initialProjects }: { initialProjects: Project[] }) {
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [editing, setEditing] = useState<Partial<Project> | null>(null);
  const [cover, setCover] = useState<UploadedImageMeta | null>(null);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  function startNew() {
    setEditing({
      title: "",
      slug: "",
      category: "residential",
      location: "",
      completion_date: new Date().toISOString().slice(0, 7),
      area_sqft: "",
      description: "",
      featured: false,
      published: true,
      display_order: projects.length + 1,
    });
    setCover(null);
  }

  function startEdit(p: Project) {
    setEditing(p);
    setCover(
      p.cover_public_id
        ? {
            public_id: p.cover_public_id,
            width: p.cover_width,
            height: p.cover_height,
            alt: p.cover_alt,
          }
        : null
    );
  }

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    if (!editing || !cover || !cover.alt.trim()) {
      setToast({ type: "err", text: "Please upload a cover image and provide alt text." });
      return;
    }

    setSaving(true);
    setToast(null);
    try {
      await upsertProjectAction({
        id: editing.id,
        title: editing.title || "",
        slug: editing.slug || slugify(editing.title || ""),
        category: (editing.category as ProjectCategory) || "residential",
        location: editing.location || "",
        completion_date: editing.completion_date || "",
        area_sqft: editing.area_sqft || "",
        description: editing.description || "",
        cover_public_id: cover.public_id,
        cover_width: cover.width,
        cover_height: cover.height,
        cover_alt: cover.alt,
        featured: Boolean(editing.featured),
        published: Boolean(editing.published),
        display_order: Number(editing.display_order || 0),
      });
      setToast({ type: "ok", text: "Project saved! Refreshing list..." });
      setEditing(null);
      window.location.reload();
    } catch (err) {
      setToast({
        type: "err",
        text: err instanceof Error ? err.message : "Failed to save project.",
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(project: Project) {
    try {
      await deleteProjectAction(project.id);
      if (project.cover_public_id && !project.cover_public_id.startsWith("http")) {
        await fetch("/api/cloudinary/delete", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ publicId: project.cover_public_id }),
        }).catch(() => {});
      }
      setProjects((prev) => prev.filter((p) => p.id !== project.id));
      setToast({ type: "ok", text: "Project deleted." });
    } catch {
      setToast({ type: "err", text: "Failed to delete project." });
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#111315]">Projects Manager</h1>
          <p className="text-sm text-slate-600">
            Create, edit, and publish construction portfolio case studies.
          </p>
        </div>
        <Button type="button" variant="primary" onClick={startNew}>
          <Plus className="h-4 w-4" />
          Add Project
        </Button>
      </div>

      {toast ? (
        <div
          className={`flex items-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium ${
            toast.type === "ok"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {toast.type === "ok" ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <AlertCircle className="h-4 w-4" />
          )}
          {toast.text}
        </div>
      ) : null}

      {editing ? (
        <form
          onSubmit={handleSave}
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <h2 className="font-display text-xl font-bold">
              {editing.id ? "Edit Project" : "New Project"}
            </h2>
            <Button type="button" variant="outline" onClick={() => setEditing(null)}>
              Cancel
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold">Title *</label>
              <input
                type="text"
                required
                value={editing.title || ""}
                onChange={(e) => {
                  const title = e.target.value;
                  setEditing((prev) => ({
                    ...prev,
                    title,
                    slug: prev?.id ? prev.slug : slugify(title),
                  }));
                }}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold">URL Slug *</label>
              <input
                type="text"
                required
                value={editing.slug || ""}
                onChange={(e) => setEditing((p) => ({ ...p, slug: slugify(e.target.value) }))}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold">Category *</label>
              <select
                value={editing.category || "residential"}
                onChange={(e) =>
                  setEditing((p) => ({ ...p, category: e.target.value as ProjectCategory }))
                }
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm"
              >
                <option value="residential">Residential</option>
                <option value="commercial">Commercial</option>
                <option value="renovation">Renovation</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold">Location *</label>
              <input
                type="text"
                required
                value={editing.location || ""}
                onChange={(e) => setEditing((p) => ({ ...p, location: e.target.value }))}
                placeholder="Westlake Hills, Austin"
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold">Completion Date *</label>
              <input
                type="text"
                required
                value={editing.completion_date || ""}
                onChange={(e) => setEditing((p) => ({ ...p, completion_date: e.target.value }))}
                placeholder="2025-11"
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 font-mono text-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold">Area (sq ft)</label>
              <input
                type="text"
                value={editing.area_sqft || ""}
                onChange={(e) => setEditing((p) => ({ ...p, area_sqft: e.target.value }))}
                placeholder="4,200 sq ft"
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold">Description *</label>
            <textarea
              rows={4}
              required
              value={editing.description || ""}
              onChange={(e) => setEditing((p) => ({ ...p, description: e.target.value }))}
              className="mt-1 w-full rounded-lg border border-slate-300 p-3 text-sm"
            />
          </div>

          <CloudinaryUploader label="Cover Image *" value={cover} onChange={setCover} />

          <div className="flex flex-wrap items-center gap-6">
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={Boolean(editing.published)}
                onChange={(e) => setEditing((p) => ({ ...p, published: e.target.checked }))}
                className="h-4 w-4 accent-amber-500"
              />
              Published
            </label>
            <label className="flex items-center gap-2 text-sm font-medium">
              <input
                type="checkbox"
                checked={Boolean(editing.featured)}
                onChange={(e) => setEditing((p) => ({ ...p, featured: e.target.checked }))}
                className="h-4 w-4 accent-amber-500"
              />
              Featured on Homepage
            </label>
            <div className="flex items-center gap-2">
              <label className="text-sm font-medium">Display Order</label>
              <input
                type="number"
                value={editing.display_order ?? 0}
                onChange={(e) =>
                  setEditing((p) => ({ ...p, display_order: Number(e.target.value) }))
                }
                className="w-20 rounded-lg border border-slate-300 px-2.5 py-1.5 text-sm"
              />
            </div>
          </div>

          <Button type="submit" variant="primary" size="lg" disabled={saving}>
            {saving ? "Saving Project..." : "Save Project"}
          </Button>
        </form>
      ) : null}

      {/* Projects Table */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {projects.length === 0 ? (
          <div className="col-span-full rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
            No projects in Supabase yet. Click &ldquo;Add Project&rdquo; to create your first one.
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-xs"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={getCloudinaryUrl(project.cover_public_id, { width: 600 })}
                alt={project.cover_alt}
                className="h-40 w-full object-cover"
              />
              <div className="p-4 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono uppercase text-amber-700">{project.category}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-semibold ${
                      project.published
                        ? "bg-emerald-100 text-emerald-800"
                        : "bg-slate-100 text-slate-600"
                    }`}
                  >
                    {project.published ? "Published" : "Draft"}
                  </span>
                </div>
                <h3 className="font-display font-bold text-[#111315]">{project.title}</h3>
                <p className="text-xs text-slate-500">{project.location}</p>
                <div className="flex gap-2 pt-2">
                  <Button type="button" variant="outline" onClick={() => startEdit(project)}>
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </Button>
                  <button
                    type="button"
                    onClick={() => handleDelete(project)}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-lg border border-red-200 px-3 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
