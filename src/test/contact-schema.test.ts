import { describe, expect, it } from "vitest";

import { contactSchema } from "@/lib/contact-schema";

const validContact = {
  fullName: "Alex Example",
  email: "alex@example.com",
  subject: "A new idea",
  message: "I would love to talk about a digital product.",
  companyWebsite: "",
};

describe("contact form validation", () => {
  it("rejects submissions with missing required fields", () => {
    expect(contactSchema.safeParse({ ...validContact, fullName: "", message: " " }).success).toBe(false);
  });

  it("rejects malformed email addresses", () => {
    expect(contactSchema.safeParse({ ...validContact, email: "not-an-email" }).success).toBe(false);
  });

  it("accepts a complete message and trims surrounding whitespace", () => {
    const result = contactSchema.safeParse({ ...validContact, fullName: "  Alex Example  " });
    expect(result.success).toBe(true);
    if (result.success) expect(result.data.fullName).toBe("Alex Example");
  });
});