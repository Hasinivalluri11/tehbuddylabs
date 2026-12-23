import { createServerFn } from "@tanstack/react-start";

import { contactSchema } from "./contact-schema";

export const sendContactMessage = createServerFn({ method: "POST" })
  .inputValidator((input) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    if (data.companyWebsite) return { ok: false, notificationSent: false };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: saved, error } = await supabaseAdmin
      .from("contact_submissions")
      .insert({
        full_name: data.fullName,
        email: data.email,
        subject: data.subject,
        message: data.message,
      })
      .select("id")
      .single();

    if (error || !saved) {
      console.error("[contact] Submission could not be stored.");
      return { ok: false, notificationSent: false };
    }

    const { notifyOwner } = await import("@lovable.dev/email-js");
    const result = await notifyOwner(
      {
        subject: `New TechBuddy Labs enquiry: ${data.subject}`,
        text: `Name: ${data.fullName}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
        replyTo: data.email,
      },
      {
        apiKey: process.env["LOVABLE_API_KEY"],
        idempotencyKey: `contact-${saved.id}`,
      },
    );

    return { ok: true, notificationSent: result.sent };
  });