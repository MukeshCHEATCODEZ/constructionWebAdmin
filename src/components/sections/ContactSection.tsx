"use client";

import { useCallback, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, MessageSquare, Mail, MapPin, CheckCircle2, Send } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { leadFormSchema, type LeadFormValues } from "@/lib/validators/lead";
import { trackConversionEvent } from "@/lib/analytics";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button, LinkButton } from "@/components/ui/Button";
import { TurnstileWidget } from "@/components/ui/TurnstileWidget";

export function ContactSection({ sourcePage = "/" }: { sourcePage?: string }) {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const [turnstileToken, setTurnstileToken] = useState<string>("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<LeadFormValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      service_type: siteConfig.services[0].title,
      budget_range: siteConfig.budgetRanges[1],
      message: "",
      honeypot: "",
      source_page: sourcePage,
    },
  });

  const handleTurnstileVerify = useCallback((token: string) => {
    setTurnstileToken(token);
  }, []);

  const handleTurnstileExpire = useCallback(() => {
    setTurnstileToken("");
  }, []);

  const onSubmit = async (values: LeadFormValues) => {
    setServerError(null);

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          turnstileToken: turnstileToken || undefined,
          source_page: sourcePage,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };
      if (!res.ok) {
        setServerError(data.error || "Unable to submit your enquiry. Please call us directly.");
        return;
      }

      trackConversionEvent("form_submit", sourcePage);
      setSubmitted(true);
      reset();
    } catch {
      setServerError("Network error. Please call us directly or try again.");
    }
  };

  return (
    <section id="contact" className="bg-white py-20 lg:py-28 border-t border-slate-200">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Direct Call & WhatsApp Column */}
          <div className="space-y-6 lg:col-span-5">
            <SectionHeading
              eyebrow="FREE CONSULTATION & ESTIMATE"
              title="Ready to Discuss Your Project?"
              description="Call us directly for immediate assistance, message us on WhatsApp, or send your project details for a callback within 24 hours."
            />

            <div className="space-y-3 pt-2">
              <LinkButton
                href={siteConfig.contact.phoneHref}
                variant="primary"
                size="lg"
                className="w-full justify-start"
                onClick={() => trackConversionEvent("call_click", sourcePage)}
              >
                <Phone className="h-5 w-5" aria-hidden="true" />
                <span>
                  Call Now: <span className="font-mono">{siteConfig.contact.phoneDisplay}</span>
                </span>
              </LinkButton>

              <LinkButton
                href={getWhatsAppUrl()}
                variant="whatsapp"
                size="lg"
                external
                className="w-full justify-start"
                onClick={() => trackConversionEvent("whatsapp_click", sourcePage)}
              >
                <MessageSquare className="h-5 w-5" aria-hidden="true" />
                Chat on WhatsApp (Fast Response)
              </LinkButton>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6 space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#111315]">Office & Engineering Yard</p>
                  <p className="text-slate-600">{siteConfig.contact.address.full}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#111315]">Direct Estimates Email</p>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="text-slate-600 hover:text-amber-600"
                  >
                    {siteConfig.contact.email}
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Enquiry Form Column */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-[#F8F9FA] p-6 sm:p-8 shadow-sm">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
                    <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-2xl font-bold text-[#111315]">
                    Enquiry Received — Thank You!
                  </h3>
                  <p className="max-w-md text-sm leading-relaxed text-slate-600">
                    Our project engineer will review your scope and call you within 1 business day. Need an immediate answer? Call{" "}
                    <a href={siteConfig.contact.phoneHref} className="font-mono font-bold text-[#111315] underline">
                      {siteConfig.contact.phoneDisplay}
                    </a>
                    .
                  </p>
                  <Button type="button" variant="outline" onClick={() => setSubmitted(false)}>
                    Send Another Enquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
                  <h3 className="font-display text-xl font-bold text-[#111315]">
                    Request a Free Site Visit & Estimate
                  </h3>

                  {/* Honeypot field for bots */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="honeypot">Leave blank</label>
                    <input
                      id="honeypot"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      {...register("honeypot")}
                    />
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-name" className="block text-sm font-semibold text-[#111315]">
                        Full Name <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="lead-name"
                        type="text"
                        placeholder="John Carter"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "lead-name-error" : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#111315] focus:border-amber-500 focus:outline-none"
                        {...register("name")}
                      />
                      {errors.name ? (
                        <p id="lead-name-error" className="mt-1 text-xs font-medium text-red-600">
                          {errors.name.message}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="lead-phone" className="block text-sm font-semibold text-[#111315]">
                        Phone Number <span className="text-red-600">*</span>
                      </label>
                      <input
                        id="lead-phone"
                        type="tel"
                        placeholder="+1 (555) 019-2834"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "lead-phone-error" : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#111315] focus:border-amber-500 focus:outline-none"
                        {...register("phone")}
                      />
                      {errors.phone ? (
                        <p id="lead-phone-error" className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone.message}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="lead-email" className="block text-sm font-semibold text-[#111315]">
                        Email <span className="text-xs font-normal text-slate-500">(optional)</span>
                      </label>
                      <input
                        id="lead-email"
                        type="email"
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "lead-email-error" : undefined}
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#111315] focus:border-amber-500 focus:outline-none"
                        {...register("email")}
                      />
                      {errors.email ? (
                        <p id="lead-email-error" className="mt-1 text-xs font-medium text-red-600">
                          {errors.email.message}
                        </p>
                      ) : null}
                    </div>

                    <div>
                      <label htmlFor="lead-service" className="block text-sm font-semibold text-[#111315]">
                        Service Type <span className="text-red-600">*</span>
                      </label>
                      <select
                        id="lead-service"
                        className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#111315] focus:border-amber-500 focus:outline-none"
                        {...register("service_type")}
                      >
                        {siteConfig.services.map((s) => (
                          <option key={s.slug} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="lead-budget" className="block text-sm font-semibold text-[#111315]">
                      Estimated Budget <span className="text-red-600">*</span>
                    </label>
                    <select
                      id="lead-budget"
                      className="mt-1.5 min-h-[44px] w-full rounded-lg border border-slate-300 bg-white px-3.5 text-sm text-[#111315] focus:border-amber-500 focus:outline-none"
                      {...register("budget_range")}
                    >
                      {siteConfig.budgetRanges.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="lead-message" className="block text-sm font-semibold text-[#111315]">
                      Project Details <span className="text-red-600">*</span>
                    </label>
                    <textarea
                      id="lead-message"
                      rows={4}
                      placeholder="Location, approximate square footage, and target start month..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "lead-message-error" : undefined}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3.5 text-sm text-[#111315] focus:border-amber-500 focus:outline-none"
                      {...register("message")}
                    />
                    {errors.message ? (
                      <p id="lead-message-error" className="mt-1 text-xs font-medium text-red-600">
                        {errors.message.message}
                      </p>
                    ) : null}
                  </div>

                  <TurnstileWidget
                    onVerify={handleTurnstileVerify}
                    onExpire={handleTurnstileExpire}
                  />

                  {serverError ? (
                    <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm font-medium text-red-700">
                      {serverError}
                    </p>
                  ) : null}

                  <Button type="submit" variant="primary" size="lg" disabled={isSubmitting} className="w-full">
                    <Send className="h-4 w-4" aria-hidden="true" />
                    {isSubmitting ? "Sending Request..." : "Get My Free Estimate"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
