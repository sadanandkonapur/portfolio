import { Contact } from "@/components/sections/Contact";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Sadanand Konapur, Full Stack Developer in Hyderabad, by email at koonapursadanand@gmail.com, phone, LinkedIn, GitHub, or the contact form.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <Contact
      deliveryEnabled={Boolean(
        process.env.FORMSPREE_FORM_ID || process.env.RESEND_API_KEY,
      )}
    />
  );
}
