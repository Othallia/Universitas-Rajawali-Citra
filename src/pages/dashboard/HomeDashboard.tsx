import { type IconName, type Page, Header, Icon } from "../../shared";

function HomeDashboard({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const menus = [
    { code: "KP01", title: "Kelulusan Tepat Waktu", description: "Pantau potensi mahasiswa menyelesaikan studi sesuai masa tempuh.", icon: "clock" as IconName, page: "potential" as Page },
    { code: "KP02", title: "Tracer Study", description: "Lihat jejak karier, studi lanjut, dan masa tunggu alumni secara menyeluruh.", icon: "users" as IconName, page: "tracer" as Page },
    { code: "KP03", title: "Ketuntasan Studi", description: "Pantau perkembangan ketuntasan studi mahasiswa program studi.", icon: "graduation" as IconName, page: "completion" as Page },
  ];
  return (
    <>
      <Header title="Sistem Monitoring Prodi" subtitle="Program Studi Teknologi Informasi · Universitas Rajawali Citra" />
      <main className="page-content home-page">
        <section className="welcome-panel">
          <div>
            <span className="welcome-label">Selamat datang, Kaprodi</span>
            <h2>Selamat pagi, Dr. Ahmad Rizal</h2>
            <p>Pilih salah satu layanan monitoring untuk melihat informasi dan perkembangan program studi Anda.</p>
          </div>
          <div className="welcome-art"><img src="/images/university-logo-transparent.png" alt="Logo Universitas Rajawali Citra" /></div>
        </section>
        <div className="home-section-head"><div><span>MODUL MONITORING</span><h2>Pilih Kebutuhan Monitoring</h2><p>Monitoring dipisahkan menjadi kelulusan tepat waktu, tracer study, dan ketuntasan studi.</p></div></div>
        <section className="module-grid">
          {menus.map((menu) => (
            <button key={menu.code} className={`module-card ${menu.page === "tracer" ? "featured" : ""}`} onClick={() => onNavigate(menu.page)}>
              <div className="module-top"><span className="module-icon"><Icon name={menu.icon} size={27} /></span><small>{menu.code}</small></div>
              <h3>{menu.title}</h3><p>{menu.description}</p>
              <div className="module-action">Buka monitoring <span>→</span></div>
            </button>
          ))}
        </section>
        <section className="monitor-note"><span><Icon name="briefcase" size={19} /></span><div><b>Mode monitoring</b><p>Seluruh informasi pada sistem ini bersifat baca-saja dan digunakan sebagai dasar evaluasi program studi.</p></div></section>
      </main>
    </>
  );
}

export { HomeDashboard };
