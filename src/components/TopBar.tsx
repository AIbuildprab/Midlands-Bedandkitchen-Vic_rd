import { HOURS_SHORT, PHONE_DISPLAY, PHONE_E164 } from "@/lib/site-contact";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <span>Leicester</span>
        <span>
          <a href={`tel:${PHONE_E164}`}>{PHONE_DISPLAY}</a>
        </span>
        <span>{HOURS_SHORT}</span>
      </div>
    </div>
  );
}
