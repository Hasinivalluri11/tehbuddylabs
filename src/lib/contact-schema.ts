import { z } from "zod";

export const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Please enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(255, "Email must be 255 characters or fewer."),
  subject: z.string().trim().min(1, "Please add a subject.").max(160, "Subject must be 160 characters or fewer."),
  message: z.string().trim().min(1, "Please add a message.").max(3000, "Message must be 3,000 characters or fewer."),
  companyWebsite: z.string().max(0, "Invalid form submission.").optional(),
});

export type ContactFormInput = z.infer<typeof contactSchema>;