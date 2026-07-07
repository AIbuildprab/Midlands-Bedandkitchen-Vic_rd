import Image from "next/image";

const LOGO_SRC = "/images/logo.png";

type LogoWordmarkProps = {
  iconSize?: number;
  priority?: boolean;
};

export function LogoWordmark({ iconSize = 76, priority = false }: LogoWordmarkProps) {
  return (
    <>
      <Image
        className="logo-image"
        src={LOGO_SRC}
        alt=""
        width={iconSize}
        height={iconSize}
        priority={priority}
      />
      <span className="logo-divider" aria-hidden="true" />
      <span className="logo-wordmark">
        <span className="logo-line-primary">Midlands Bedrooms</span>
        <span className="logo-subblock">
          <span className="logo-line-secondary">And Kitchens</span>
          <span className="logo-rules" aria-hidden="true">
            <span className="logo-rule logo-rule-long" />
            <span className="logo-rule logo-rule-short" />
          </span>
        </span>
      </span>
    </>
  );
}
