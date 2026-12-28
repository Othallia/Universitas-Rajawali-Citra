import { type Page, Icon, Logo } from "../../shared";

function Sidebar({ page, studentOrigin, onNavigate }: { page: Page; studentOrigin: "potential" | "completion"; onNavigate: (p: Page) => void }) {
  const tracerActive = ["tracer", "alumni", "profile", "workplaces"].includes(page);
  const studentDetailActive = ["studentProfile", "transcript", "attendance", "guidance"].includes(page);
  const potentialActive = page === "potential" || (studentDetailActive && studentOrigin === "potential");
  const completionActive = page === "completion" || (studentDetailActive && studentOrigin === "completion");
  return (
    <aside className="sidebar">
      <button className="sidebar-logo-button" onClick={() => onNavigate("home")} aria-label="Kembali ke dashboard utama"><Logo /></button>
      <nav className="primary-nav">
        <button className={page === "home" ? "active" : ""} onClick={() => onNavigate("home")}><Icon name="dashboard" /><span>Dashboard</span></button>
        <button className={potentialActive ? "active" : ""} onClick={() => onNavigate("potential")}><Icon name="graduation" /><span>Kelulusan Tepat Waktu</span></button>
        <button className={completionActive ? "active" : ""} onClick={() => onNavigate("completion")}><Icon name="document" /><span>Ketuntasan Studi</span></button>
        <button className={tracerActive ? "active" : ""} onClick={() => onNavigate("tracer")}><Icon name="chart" /><span>Tracer Study</span></button>
      </nav>
      <div className="sidebar-profile">
        <div className="profile-mini"><div><b>Dr. Ahmad Rizal</b><small>Kepala Program Studi</small></div></div>
      </div>
    </aside>
  );
}

export { Sidebar };
