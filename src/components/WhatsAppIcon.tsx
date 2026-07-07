import Image from "next/image";

type WhatsAppIconProps = {
  className?: string;
  variant?: "light" | "brand";
};

export function WhatsAppIcon({ className, variant = "light" }: WhatsAppIconProps) {
  const src =
    variant === "brand" ? "/icons/whatsapp-green.svg" : "/icons/whatsapp-white.svg";

  return (
    <Image
      className={className}
      src={src}
      alt=""
      width={24}
      height={24}
      aria-hidden
    />
  );
}
