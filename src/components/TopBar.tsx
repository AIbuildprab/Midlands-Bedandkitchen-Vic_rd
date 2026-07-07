import { HOURS_SHORT, PHONE_DISPLAY, PHONE_E164 } from "@/lib/site-contact";

export function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <span className="topbar-location">Leicester</span>
        <a className="topbar-phone" href={`tel:${PHONE_E164}`}>
          {PHONE_DISPLAY}
        </a>
        <span className="topbar-hours">{HOURS_SHORT}</span>
      </div>
    </div>
  );
}
