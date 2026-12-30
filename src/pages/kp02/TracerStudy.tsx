import { useState } from "react";
import {
  type Alumni,
  type Page,
  Filter,
  Header,
  Icon,
  MetricCard,
  PageNavigation,
  ProfilePhoto,
  alumniData,
  getAlumniPhoto,
  groupWorkplaces,
  parseIdDate,
  parseNumber,
  percentOf,
  usePagination,
} from "../../shared";

const alumniCohorts = [...new Set(alumniData.map((a) => a.nim.slice(0, 4)))].sort().reverse();
const alumniPeriods = ["Januari", "Juni", "Oktober"];
const missingAlumniStatus = "Belum ada data pekerjaan maupun Study S2";
const alumniStatuses = ["Bekerja", "Study S2", "Bekerja dan Study S2", "Belum bekerja dan belum Study S2", missingAlumniStatus]
  .filter((status) => alumniData.some((alumni) => (alumni.status || missingAlumniStatus) === status));
const alumniStatusLabel = (a: Alumni) => a.status || missingAlumniStatus;
const currencyFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});
const formatCurrency = (value?: string) => value ? currencyFormatter.format(parseNumber(value)) : "—";

function useAlumniScope() {
  const [cohort, setCohort] = useState("");
  const [period, setPeriod] = useState("");
  return {
    key: `${cohort}/${period}`,
    records: alumniData.filter((a) => (!cohort || a.nim.startsWith(cohort)) && (!period || a.graduation.split(" ")[0] === period)),
    reset: () => {
      setCohort("");
      setPeriod("");
    },
    controls: <><Filter label="Semua angkatan" value={cohort} options={alumniCohorts} onChange={setCohort} /><Filter label="Semua periode lulus" value={period} options={alumniPeriods} onChange={setPeriod} /></>,
  };
}

function DonutChart({ total, segments }: { total: number; segments: { label: string; value: number; color: string }[] }) {
  let cursor = 0;
  const stops = segments.map((segment) => {
    const from = cursor;
    cursor += total ? segment.value * 100 / total : 0;
    return `${segment.color} ${from}% ${cursor}%`;
  });
  return (
    <div className="donut-section">
      <div className="donut" style={{ background: total ? `conic-gradient(${stops.join(", ")}, #e8edf5 ${cursor}% 100%)` : "#e8edf5" }} aria-label={segments.map((segment) => `${segment.label} ${percentOf(segment.value, total)} persen`).join(", ")}>
        <div><b>{total}</b><span>Alumni</span></div>
      </div>
      <div className="donut-legend">
        {segments.map((segment) => <div key={segment.label}><i className="dot" style={{ background: segment.color }}></i><span>{segment.label} ({segment.value})</span><b>{percentOf(segment.value, total)}%</b></div>)}
      </div>
    </div>
  );
}



function Dashboard({ onNavigate }: { onNavigate: (page: Page) => void }) {
  const scope = useAlumniScope();
  const selected = scope.records;
  const total = selected.length;
  const workers = selected.filter((alumni) => alumni.company);
  const students = selected.filter((alumni) => alumni.university);
  const salaryData = workers.filter((alumni) => alumni.salary);
  const studyWaitValues = students
    .map((alumni) => parseNumber(alumni.studyWait))
    .filter((value) => value > 0);
  const average = (values: number[]) => values.length
    ? (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1).replace(".", ",")
    : "—";
  const studyWait = average(studyWaitValues);
  const fieldCounts = Object.entries(workers.reduce<Record<string, number>>((counts, alumni) => ({ ...counts, [alumni.field!]: (counts[alumni.field!] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);
  const fields = fieldCounts.map(([label, value]) => [label, value, percentOf(value, workers.length)] as const);
  const jobSegments = [
    { label: "Karyawan", value: selected.filter((a) => a.jobType === "Karyawan").length, color: "#245fd1" },
    { label: "Wirausaha", value: selected.filter((a) => a.jobType === "Wirausaha").length, color: "#4db8ba" },
    { label: "Belum ada data pekerjaan", value: total - workers.length, color: "#b8c4d6" },
  ];
  const studySegments = [
    { label: "Menempuh Study S2", value: students.length, color: "#e9b351" },
    { label: "Belum ada data Study S2", value: total - students.length, color: "#b8c4d6" },
  ];
  const salaryRanges: [string, number, number][] = [["Di bawah Rp3 juta", 0, 3e6], ["Rp3–5 juta", 3e6, 5e6 + 1], ["Rp5–<7 juta", 5e6 + 1, 7e6], ["Rp7–10 juta", 7e6, 1e7 + 1], ["Di atas Rp10 juta", 1e7 + 1, Infinity]];
  const salaries = salaryRanges.map(([label, min, max]) => [label, salaryData.filter((a) => { const value = parseNumber(a.salary); return value >= min && value < max; }).length] as const);
  const topSalary = Math.max(4, ...salaries.map(([, value]) => value));
  const salaryAxisMax = Math.max(10, Math.ceil(topSalary / 10) * 10);
  const salaryTicks = [0, salaryAxisMax * .25, salaryAxisMax * .5, salaryAxisMax * .75, salaryAxisMax];
  return (
    <>
      <Header title="Tracer Study" subtitle="Ringkasan pekerjaan dan studi lanjut alumni" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Dashboard", onClick: () => onNavigate("home") }, { label: "Tracer Study" }]} backLabel="Kembali ke Dashboard" onBack={() => onNavigate("home")} />
        <section className="filter-bar">
          <div className="filter-heading"><span className="filter-icon"><Icon name="calendar" /></span><div><b>Filter data</b><small>Sesuaikan periode data yang ditampilkan</small></div></div>
          <div className="filter-controls">
            {scope.controls}
            {scope.key !== "/" && (
              <button type="button" className="reset-button tracer-filter-reset" onClick={scope.reset}>
                Reset Filter
              </button>
            )}
          </div>
        </section>
        <section className="tracer-metrics">
          <MetricCard icon="users" label="Total alumni terdata" value={`${total}`} note="Responden tracer study" tone="blue-tone" />
          <MetricCard icon="briefcase" label="Sudah bekerja" value={`${workers.length}`} note="Termasuk alumni yang juga S2" tone="cyan-tone" />
          <MetricCard icon="graduation" label="Melanjutkan Study S2" value={`${students.length}`} note="Termasuk alumni yang juga bekerja" tone="gold-tone" />
          <MetricCard icon="users" label="Belum mengisi tracer" value={`${selected.filter((alumni) => !alumni.status).length}`} note="Alumni yang belum mengisi status tracer" tone="blue-tone" />
          <MetricCard icon="clock" label="Rata-rata masa tunggu Study S2" value={studyWait} suffix="bulan" note={`Rata-rata dari ${studyWaitValues.length} alumni dengan data masa tunggu Study S2`} tone="gold-tone" />
        </section>
        <section className="tracer-chart-grid">
          <article className="panel field-chart">
            <div className="panel-head"><div><h3>Bidang Pekerjaan Terbanyak</h3><p>Bidang industri yang paling banyak menyerap alumni. Dasar persentase: {workers.length} alumni dengan data pekerjaan.</p></div></div>
            <div className="horizontal-bars">
              {fields.map(([label, value, width], index) => <div className="field-bar-row" key={label}><span>{label}</span><div className="bar-track"><i style={{ width: `${width}%` }} className={index === 0 ? "bar-primary" : ""}></i></div><b>{value} ({width}%)</b></div>)}
            </div>
          </article>
          <article className="panel">
            <div className="panel-head"><div><h3>Status Alumni Saat Ini</h3><p>Perbandingan status pekerjaan alumni saat ini. Dasar: {total} alumni terdata.</p></div></div>
            <DonutChart total={total} segments={jobSegments} />
          </article>
          <article className="panel">
            <div className="panel-head"><div><h3>Status Studi Lanjut Alumni</h3><p>Alumni yang tercatat menempuh Study S2. Dasar: {total} alumni terdata.</p></div></div>
            <DonutChart total={total} segments={studySegments} />
          </article>
          <article className="panel salary-panel">
            <div className="panel-head"><div><h3>Sebaran gaji pertama</h3><p>Jumlah alumni pada setiap rentang gaji pertama, hanya dari {salaryData.length} alumni yang mengisi nominal gaji.</p></div><span className="panel-badge">Rupiah per bulan</span></div>
            <div className="salary-chart">
              <div className="salary-chart-rows">
                {salaries.map(([label, value]) => (
                  <div className="salary-bar-row" key={label}>
                    <span>{label}</span>
                    <div className="bar-track"><i className="bar-primary" style={{ width: `${value / salaryAxisMax * 100}%` }} /></div>
                    <b>{value}</b>
                  </div>
                ))}
              </div>
              <div className="salary-chart-axis" aria-hidden="true">
                {salaryTicks.map((tick) => <span key={tick}>{Math.round(tick)}</span>)}
              </div>
            </div>
          </article>
        </section>
        <div className="explore-heading"><span>DATA PENDUKUNG</span><h2>Informasi Lebih Lanjut</h2></div>
        <section className="explore-grid">
          <button onClick={() => onNavigate("alumni")}><span className="explore-icon blue-tone"><Icon name="users" size={25} /></span><div><h3>Daftar Alumni</h3><p>Lihat status dan profil tracer study setiap alumni.</p></div><i>→</i></button>
          <button onClick={() => onNavigate("workplaces")}><span className="explore-icon cyan-tone"><Icon name="building" size={25} /></span><div><h3>Daftar Tempat Kerja</h3><p>Lihat institusi beserta alumni yang bekerja di sana.</p></div><i>→</i></button>
        </section>
      </main>
    </>
  );
}

function StatusBadge({ status }: { status: Alumni["status"] }) {
  if (!status) return <span className="status-badge empty">{missingAlumniStatus}</span>;
  const badges = status === "Bekerja dan Study S2"
    ? [{ label: "Bekerja", tone: "working" }, { label: "Study S2", tone: "studying" }]
    : [{ label: status, tone: status === "Bekerja" ? "working" : status === "Study S2" ? "studying" : "empty" }];
  return <span className="status-badge-group">{badges.map((badge) => <span key={badge.label} className={`status-badge ${badge.tone}`}><i></i>{badge.label}</span>)}</span>;
}

function AlumniList({ onSelect, onNavigate }: { onSelect: (a: Alumni) => void; onNavigate: (page: Page) => void }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const scope = useAlumniScope();
  const activeStatus = alumniStatuses.includes(status) ? status : "";
  const filtered = scope.records.filter((a) => (!activeStatus || alumniStatusLabel(a) === activeStatus) && `${a.name} ${a.nim}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => Number(!a.status) - Number(!b.status) || Math.max(parseNumber(b.jobWait), parseNumber(b.studyWait)) - Math.max(parseNumber(a.jobWait), parseNumber(a.studyWait)) || a.name.localeCompare(b.name));
  const paged = usePagination(filtered, `${scope.key}/${activeStatus}/${search}`);
  const hasFilters = Boolean(scope.key !== "/" || activeStatus || search.trim());
  const resetFilters = () => {
    scope.reset();
    setStatus("");
    setSearch("");
  };
  return (
    <>
      <Header title="Daftar Alumni" subtitle="Telusuri informasi tracer study alumni Program Studi Teknologi Informasi" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Tracer Study", onClick: () => onNavigate("tracer") }, { label: "Daftar Alumni" }]} backLabel="Kembali ke Ringkasan" onBack={() => onNavigate("tracer")} />
        <section className="filter-bar alumni-filter-bar">
          <div className="filter-heading"><span className="filter-icon"><Icon name="calendar" /></span><div><b>Filter data</b><small>Sesuaikan angkatan, periode lulus, dan status alumni</small></div></div>
          <div className="filter-controls alumni-filter-controls">
            {scope.controls}
            <Filter label="Semua status" value={activeStatus} options={alumniStatuses} onChange={setStatus} />
            <div className="search-box"><Icon name="search" size={18} /><input aria-label="Cari alumni dengan nama atau NIM" placeholder="Cari nama atau NIM..." value={search} onChange={(event) => setSearch(event.target.value)} />{search && <button aria-label="Hapus pencarian" onClick={() => setSearch("")}><Icon name="close" size={16} /></button>}</div>
            <button type="button" className="alumni-filter-reset" onClick={resetFilters} disabled={!hasFilters}>
              <span aria-hidden="true">↻</span> Reset Filter
            </button>
          </div>
        </section>
        <section className="panel table-panel">
          <div className="table-toolbar">
            <div><h2>Data alumni</h2><p>Menampilkan {filtered.length} dari {scope.records.length} alumni sesuai filter.</p></div>
          </div>
          <div className="table-scroll">
            <table>
              <thead><tr><th>Nama alumni</th><th>NIM</th><th>Periode wisuda</th><th>Status saat ini</th><th></th></tr></thead>
              <tbody>
                {paged.rows.map((alumni) => <tr key={alumni.id}>
                  <td><div className="person-cell"><span style={{ background: alumni.color }}>{alumni.initials}</span><div><b>{alumni.name}</b></div></div></td>
                  <td className="mono">{alumni.nim}</td><td>{alumni.graduation}</td><td><StatusBadge status={alumni.status} /></td><td><button className="row-button min-h-11 min-w-11" onClick={() => onSelect(alumni)} aria-label={`Lihat profil ${alumni.name}`}><Icon name="chevron" size={18} /></button></td>
                </tr>)}
                {!paged.rows.length && <tr><td colSpan={5}><div className="alumni-empty-state"><b>Tidak ada alumni yang cocok</b><span>Coba ubah kata kunci atau hapus beberapa filter.</span></div></td></tr>}
              </tbody>
            </table>
          </div>
          {paged.controls}
        </section>
      </main>
    </>
  );
}

function DetailItem({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return <div className="detail-item"><span><Icon name={icon} size={19} /></span><div><small>{label}</small><b>{value}</b></div></div>;
}

function AlumniProfile({ alumni, origin, onNavigate }: { alumni: Alumni; origin: "alumni" | "workplaces"; onNavigate: (page: Page) => void }) {
  const photoUrl = getAlumniPhoto(alumni);
  const hasWork = Boolean(alumni.company);
  const hasStudy = Boolean(alumni.university);
  const backLabel = origin === "alumni" ? "Daftar Alumni" : "Daftar Tempat Kerja";
  return (
    <>
      <Header title="Profil Alumni" subtitle="Informasi lengkap hasil tracer study alumni" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Tracer Study", onClick: () => onNavigate("tracer") }, { label: backLabel, onClick: () => onNavigate(origin) }, { label: alumni.name }]} backLabel={`Kembali ke ${backLabel}`} onBack={() => onNavigate(origin)} />
        <section className="profile-hero panel">
          <ProfilePhoto key={alumni.id} url={photoUrl} initials={alumni.initials} color={alumni.color} />
          <div className="profile-main"><div className="profile-title"><h2>{alumni.name}</h2><StatusBadge status={alumni.status} /></div><p>NIM {alumni.nim}</p><div className="contact-row"><span><Icon name="phone" size={16} />{alumni.phone}</span></div></div>
          <div className="graduation-box"><small>Periode kelulusan</small><b><Icon name="calendar" size={18} />{alumni.graduation}</b></div>
        </section>
        <div className="dual-detail-grid">
          <section className={`panel detail-panel ${!hasWork ? "empty-panel" : ""}`}>
            <div className="panel-head detail-head"><div className="section-icon blue-tone"><Icon name="briefcase" /></div><div><h3>Informasi pekerjaan</h3><p>Riwayat pekerjaan pertama alumni</p></div></div>
            {hasWork ? <div className="details-grid">
                <DetailItem icon="building" label="Tempat kerja" value={alumni.company!} />
                <DetailItem icon="briefcase" label="Bidang pekerjaan" value={alumni.field!} />
                <DetailItem icon="map" label="Lingkup pekerjaan" value={alumni.scope!} />
                <DetailItem icon="users" label="Jabatan" value={alumni.role!} />
                <DetailItem icon="briefcase" label="Jenis pekerjaan" value={alumni.jobType!} />
                <DetailItem icon="money" label="Gaji pertama" value={formatCurrency(alumni.salary)} />
                <DetailItem icon="clock" label="Masa tunggu kerja" value={alumni.jobWait!} />
              </div> : <div className="no-data"><span><Icon name="briefcase" size={25} /></span><b>Belum ada data pekerjaan</b><p>Belum dapat disimpulkan apakah alumni belum bekerja atau belum mengisi tracer study.</p></div>}
          </section>
          <section className={`panel detail-panel ${!hasStudy ? "empty-panel" : ""}`}>
            <div className="panel-head detail-head"><div className="section-icon gold-tone"><Icon name="graduation" /></div><div><h3>Informasi studi lanjut</h3><p>Riwayat pendidikan magister alumni</p></div></div>
            {hasStudy ? <div className="details-grid study-details">
                <DetailItem icon="building" label="Universitas tujuan" value={alumni.university!} />
                <DetailItem icon="graduation" label="Program Study S2" value={alumni.program!} />
                <DetailItem icon="clock" label="Masa tunggu Study S2" value={alumni.studyWait!} />
              </div> : <div className="no-data"><span><Icon name="graduation" size={25} /></span><b>Belum ada data studi lanjut</b><p>Belum dapat disimpulkan apakah alumni tidak melanjutkan Study S2 atau belum mengisi tracer study.</p></div>}
          </section>
        </div>
      </main>
    </>
  );
}

function Workplaces({ onNavigate, onSelect }: { onNavigate: (page: Page) => void; onSelect: (alumni: Alumni) => void }) {
  const [search, setSearch] = useState("");
  const [field, setField] = useState("");
  const [workplaceType, setWorkplaceType] = useState("Semua");
  const [expanded, setExpanded] = useState("");
  const scope = useAlumniScope();
  const workerRecords = scope.records.filter((alumni) => Boolean(alumni.company));
  const records = workerRecords.filter((a) => {
    const typeMatches = workplaceType === "Semua"
      || (workplaceType === "Perusahaan" && a.jobType !== "Wirausaha")
      || (workplaceType === "Wirausaha" && a.jobType === "Wirausaha");
    return typeMatches && (!field || field === a.field) && `${a.company} ${a.name} ${a.nim}`.toLowerCase().includes(search.trim().toLowerCase());
  });
  const filtered = groupWorkplaces(records).sort((a, b) => b.alumni.length - a.alumni.length || a.name.localeCompare(b.name));
  const paged = usePagination(filtered, `${scope.key}/${workplaceType}/${field}/${search}`, 10);
  const hasFilters = Boolean(scope.key !== "/" || workplaceType !== "Semua" || field || search.trim());
  const resetFilters = () => {
    scope.reset();
    setWorkplaceType("Semua");
    setField("");
    setSearch("");
  };
  return (
    <>
      <Header title="Daftar Tempat Kerja" subtitle="Persebaran institusi tempat alumni membangun karier" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Tracer Study", onClick: () => onNavigate("tracer") }, { label: "Daftar Tempat Kerja" }]} backLabel="Kembali ke Ringkasan" onBack={() => onNavigate("tracer")} />
        <section className="workplace-metrics">
          <MetricCard icon="building" label="Total institusi" value={`${filtered.length}`} note="Sesuai filter" tone="blue-tone" />
          <MetricCard icon="users" label="Total alumni bekerja" value={`${records.length}`} note="Sesuai filter" tone="cyan-tone" />
          <MetricCard icon="chart" label="Bidang terpopuler" value={filtered.flatMap((w) => w.fields)[0] ?? "—"} note="Bidang paling sering muncul" tone="gold-tone" />
          <MetricCard icon="briefcase" label="Alumni wirausaha" value={`${records.filter((a) => a.jobType === "Wirausaha").length}`} note="Bekerja secara mandiri" tone="blue-tone" />
        </section>
        <section className="workplace-filter-panel">
          <div className="workplace-type-tabs" role="tablist" aria-label="Jenis tempat kerja">
            {["Semua", "Perusahaan", "Wirausaha"].map((type) => (
              <button key={type} type="button" role="tab" aria-selected={workplaceType === type} className={workplaceType === type ? "active" : ""} onClick={() => setWorkplaceType(type)}>{type}</button>
            ))}
          </div>
          <div className="workplace-filter-controls">
            <div className="search-box"><Icon name="search" size={18} /><input aria-label="Cari institusi, nama alumni, atau NIM" placeholder="Cari institusi / alumni" value={search} onChange={(e) => setSearch(e.target.value)} /></div>
            {scope.controls}
            <Filter label="Semua bidang kerja" value={field} options={[...new Set(alumniData.flatMap((a) => a.field ? [a.field] : []))].sort()} onChange={setField} />
            <button type="button" className="alumni-filter-reset" onClick={resetFilters} disabled={!hasFilters}>
              <span aria-hidden="true">↻</span> Reset Filter
            </button>
          </div>
        </section>
        <section className="panel table-panel">
          <div className="table-toolbar"><div><h2>Tempat kerja dengan alumni terbanyak</h2><p>Diurutkan dari jumlah alumni terbanyak untuk melihat konsentrasi penyerapan dan peluang relasi institusi.</p></div></div>
          <div className="table-scroll"><table className="workplace-table"><thead><tr><th>Institusi</th><th>Lokasi</th><th>Bidang kerja</th><th>Jumlah alumni</th></tr></thead><tbody>
            {paged.rows.map((w) => {
              const open = expanded === w.name;
              return <WorkplaceRows key={w.name} workplace={w} open={open} onToggle={() => setExpanded(open ? "" : w.name)} onSelect={onSelect} />;
            })}
          </tbody></table></div>
          {paged.controls}
        </section>
      </main>
    </>
  );
}

function WorkplaceRows({ workplace: w, open, onToggle, onSelect }: { workplace: ReturnType<typeof groupWorkplaces>[number]; open: boolean; onToggle: () => void; onSelect: (a: Alumni) => void }) {
  return (
    <>
      <tr className={`workplace-row ${open ? "open" : ""}`}>
        <td>
          <button className="workplace-toggle" aria-expanded={open} onClick={onToggle}>
            <span className="workplace-chevron">{open ? "⌄" : "›"}</span>
            <strong>{w.name}</strong>
          </button>
        </td>
        <td>{w.location}</td>
        <td>{w.fields.join(", ")}</td>
        <td><span className="workplace-count">{w.alumni.length} alumni</span></td>
      </tr>
      {open && (
        <tr className="workplace-detail-row">
          <td colSpan={4}>
            <div className="workplace-alumni-list">
              {w.alumni.map((a) => (
                <button key={a.id} type="button" onClick={() => onSelect(a)}>
                  <span className="workplace-alumni-avatar" style={{ background: a.color }}>{a.initials}</span>
                  <span className="workplace-alumni-copy">
                    <strong>{a.name}</strong>
                    <small>{a.nim} · Angkatan {a.nim.slice(0, 4)}</small>
                  </span>
                  <span className="workplace-alumni-role">{a.role}</span>
                  <span aria-hidden="true">›</span>
                </button>
              ))}
            </div>
          </td>
        </tr>
      )}
    </>
  );
}

export { Dashboard, AlumniList, AlumniProfile, Workplaces };
