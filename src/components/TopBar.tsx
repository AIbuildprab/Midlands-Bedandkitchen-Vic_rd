export function TopBar() {
  return (
    <div className="topbar">
      <div className="topbar-inner">
        <span>West Bromwich & the West Midlands</span>
        <span>
          <a href="tel:+447312094979">073 1209 4979</a>
          <span className="secondary-phone">
            {" "}
            <span className="sep">·</span>{" "}
            <a href="tel:+447577443300">075 7744 3300</a>
          </span>
        </span>
        <span>Mon–Sat · By appointment</span>
      </div>
    </div>
  );
}
