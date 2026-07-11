import { WhatsAppIcon } from "./WhatsAppIcon";
import { whatsappUrl } from "@/lib/gallery-data";

type WhatsAppFloatProps = {
  href?: string;
};

export function WhatsAppFloat({ href = whatsappUrl("") }: WhatsAppFloatProps) {
  return (
    <a
      className="wa-float"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
    >
      <WhatsAppIcon />
    </a>
  );
}
