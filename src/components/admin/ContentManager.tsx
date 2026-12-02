"use client";

import { useState } from "react";
import { Plus, Trash2, CheckCircle2, Save } from "lucide-react";
import type { FaqItem, SiteSettings, Testimonial } from "@/types";
import {
  deleteFaqAction,
  deleteTestimonialAction,
  updateSiteSettingsAction,
  upsertFaqAction,
  upsertTestimonialAction,
} from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";

interface ContentManagerProps {
  initialTestimonials: Testimonial[];
  initialFaqs: FaqItem[];
  initialSettings: SiteSettings;
}

export function ContentManager({
  initialTestimonials,
  initialFaqs,
  initialSettings,
}: ContentManagerProps) {
  const [tab, setTab] = useState<"settings" | "testimonials" | "faqs">("settings");
  const [settings, setSettings] = useState(initialSettings);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [faqs, setFaqs] = useState(initialFaqs);
  const [toast, setToast] = useState<string | null>(null);

  const [newTestimonial, setNewTestimonial] = useState({
    client_name: "",
    client_role: "",
    project_type: "",
    quote: "",
    rating: 5,
  });

  const [newFaq, setNewFaq] = useState({ question: "", answer: "" });

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  async function saveSettings(e: React.FormEvent) {
    e.preventDefault();
    await updateSiteSettingsAction({
      hero_headline: settings.hero_headline,
      hero_description: settings.hero_description,
      hero_image_public_id: settings.hero_image_public_id,
      contact_phone: settings.contact_phone,
      contact_whatsapp: settings.contact_whatsapp,
      contact_email: settings.contact_email,
      contact_address: settings.contact_address,
    });
    showToast("Site settings saved & revalidated.");
  }

  async function addTestimonial(e: React.FormEvent) {
    e.preventDefault();
    await upsertTestimonialAction({
      ...newTestimonial,
      published: true,
      display_order: testimonials.length + 1,
    });
    setNewTestimonial({ client_name: "", client_role: "", project_type: "", quote: "", rating: 5 });
    showToast("Testimonial added! Refreshing...");
    window.location.reload();
  }

  async function removeTestimonial(id: string) {
    await deleteTestimonialAction(id);
    setTestimonials((prev) => prev.filter((t) => t.id !== id));
    showToast("Testimonial deleted.");
  }

  async function addFaq(e: React.FormEvent) {
    e.preventDefault();
    await upsertFaqAction({
      ...newFaq,
      published: true,
      display_order: faqs.length + 1,
    });
    setNewFaq({ question: "", answer: "" });
    showToast("FAQ added! Refreshing...");
    window.location.reload();
  }

  async function removeFaq(id: string) {
    await deleteFaqAction(id);
    setFaqs((prev) => prev.filter((f) => f.id !== id));
    showToast("FAQ deleted.");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold text-[#111315]">
          Content & Site Settings
        </h1>
        <p className="text-sm text-slate-600">
          Update hero copy, contact details, client testimonials, and FAQs.
        </p>
      </div>

      {toast ? (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-medium text-emerald-800">
          <CheckCircle2 className="h-4 w-4" />
          {toast}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3">
        {(
          [
            { id: "settings", label: "Hero & Contact" },
            { id: "testimonials", label: `Testimonials (${testimonials.length})` },
            { id: "faqs", label: `FAQs (${faqs.length})` },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[40px] rounded-lg px-4 text-sm font-semibold ${
              tab === t.id ? "bg-[#111315] text-amber-400" : "bg-white text-slate-700 border border-slate-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "settings" ? (
        <form
          onSubmit={saveSettings}
          className="max-w-3xl space-y-4 rounded-xl border border-slate-200 bg-white p-6"
        >
          <div>
            <label className="block text-sm font-semibold">Hero Headline</label>
            <input
              type="text"
              required
              value={settings.hero_headline}
              onChange={(e) => setSettings({ ...settings, hero_headline: e.target.value })}
              className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold">Hero Description</label>
            <textarea
              rows={3}
              required
              value={settings.hero_description}
              onChange={(e) => setSettings({ ...settings, hero_description: e.target.value })}
              className="mt-1 w-full rounded-lg border border-slate-300 p-3 text-sm"
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-semibold">Phone Display</label>
              <input
                type="text"
                required
                value={settings.contact_phone}
                onChange={(e) => setSettings({ ...settings, contact_phone: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold">WhatsApp Number (digits only)</label>
              <input
                type="text"
                required
                value={settings.contact_whatsapp}
                onChange={(e) => setSettings({ ...settings, contact_whatsapp: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold">Contact Email</label>
              <input
                type="email"
                required
                value={settings.contact_email}
                onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-semibold">Office Address</label>
              <input
                type="text"
                required
                value={settings.contact_address}
                onChange={(e) => setSettings({ ...settings, contact_address: e.target.value })}
                className="mt-1 min-h-[44px] w-full rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
          </div>
          <Button type="submit" variant="primary" size="md">
            <Save className="h-4 w-4" />
            Save Settings
          </Button>
        </form>
      ) : null}

      {tab === "testimonials" ? (
        <div className="space-y-6">
          <form
            onSubmit={addTestimonial}
            className="max-w-3xl space-y-4 rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="font-display text-lg font-bold">Add Testimonial</h2>
            <div className="grid gap-3 sm:grid-cols-3">
              <input
                type="text"
                required
                placeholder="Client Name"
                value={newTestimonial.client_name}
                onChange={(e) =>
                  setNewTestimonial({ ...newTestimonial, client_name: e.target.value })
                }
                className="min-h-[42px] rounded-lg border border-slate-300 px-3 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Role / Location"
                value={newTestimonial.client_role}
                onChange={(e) =>
                  setNewTestimonial({ ...newTestimonial, client_role: e.target.value })
                }
                className="min-h-[42px] rounded-lg border border-slate-300 px-3 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Project Type"
                value={newTestimonial.project_type}
                onChange={(e) =>
                  setNewTestimonial({ ...newTestimonial, project_type: e.target.value })
                }
                className="min-h-[42px] rounded-lg border border-slate-300 px-3 text-sm"
              />
            </div>
            <textarea
              rows={3}
              required
              placeholder="Client review quote..."
              value={newTestimonial.quote}
              onChange={(e) => setNewTestimonial({ ...newTestimonial, quote: e.target.value })}
              className="w-full rounded-lg border border-slate-300 p-3 text-sm"
            />
            <Button type="submit" variant="primary" size="md">
              <Plus className="h-4 w-4" />
              Add Testimonial
            </Button>
          </form>

          <div className="space-y-3">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <p className="font-display font-bold">{t.client_name}</p>
                  <p className="text-xs text-slate-500">
                    {t.client_role} · {t.project_type}
                  </p>
                  <p className="mt-2 text-sm text-slate-700">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeTestimonial(t.id)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {tab === "faqs" ? (
        <div className="space-y-6">
          <form
            onSubmit={addFaq}
            className="max-w-3xl space-y-4 rounded-xl border border-slate-200 bg-white p-6"
          >
            <h2 className="font-display text-lg font-bold">Add FAQ</h2>
            <input
              type="text"
              required
              placeholder="Question"
              value={newFaq.question}
              onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
              className="min-h-[42px] w-full rounded-lg border border-slate-300 px-3 text-sm"
            />
            <textarea
              rows={3}
              required
              placeholder="Answer"
              value={newFaq.answer}
              onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
              className="w-full rounded-lg border border-slate-300 p-3 text-sm"
            />
            <Button type="submit" variant="primary" size="md">
              <Plus className="h-4 w-4" />
              Add FAQ
            </Button>
          </form>

          <div className="space-y-3">
            {faqs.map((f) => (
              <div
                key={f.id}
                className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4"
              >
                <div>
                  <p className="font-display font-bold">{f.question}</p>
                  <p className="mt-1 text-sm text-slate-600">{f.answer}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFaq(f.id)}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-red-200 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
