import { Resend } from "resend";
import { siteConfig } from "@/config/site";

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

interface LeadNotificationInput {
  name: string;
  phone: string;
  email?: string | null;
  service_type: string;
  budget_range: string;
  message: string;
  source_page?: string | null;
}

export async function sendLeadNotificationEmail(lead: LeadNotificationInput): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.LEAD_NOTIFICATION_EMAIL || siteConfig.contact.email;
  const fromEmail = process.env.RESEND_FROM_EMAIL || "Website Leads <onboarding@resend.dev>";

  if (!apiKey) {
    return;
  }

  const resend = new Resend(apiKey);

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; color: #111315;">
      <div style="background: #111315; color: #ffffff; padding: 20px 24px; border-radius: 8px 8px 0 0;">
        <h2 style="margin: 0; color: #f59e0b;">New Construction Quote Enquiry</h2>
        <p style="margin: 4px 0 0; font-size: 13px; color: #cbd5e1;">${escapeHtml(siteConfig.company.name)}</p>
      </div>
      <div style="border: 1px solid #e2e8f0; border-top: 0; padding: 24px; border-radius: 0 0 8px 8px;">
        <p><strong>Client Name:</strong> ${escapeHtml(lead.name)}</p>
        <p><strong>Phone:</strong> <a href="tel:${escapeHtml(lead.phone)}">${escapeHtml(lead.phone)}</a></p>
        <p><strong>Email:</strong> ${lead.email ? escapeHtml(lead.email) : "Not provided"}</p>
        <p><strong>Service:</strong> ${escapeHtml(lead.service_type)}</p>
        <p><strong>Budget Range:</strong> ${escapeHtml(lead.budget_range)}</p>
        <p><strong>Source Page:</strong> ${escapeHtml(lead.source_page || "/")}</p>
        <hr style="border: 0; border-top: 1px solid #e2e8f0; margin: 16px 0;" />
        <p><strong>Project Details:</strong></p>
        <p style="white-space: pre-wrap; background: #f8f9fa; padding: 12px; border-radius: 6px;">${escapeHtml(lead.message)}</p>
      </div>
    </div>
  `;

  await resend.emails.send({
    from: fromEmail,
    to: [toEmail],
    subject: `New Lead: ${lead.name} — ${lead.service_type}`,
    html,
  });
}
