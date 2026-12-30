import { useState } from "react";
import {
  type Page,
  type Student,
  Filter,
  Header,
  Icon,
  MetricCard,
  PageNavigation,
  StudentIdentity,
  cohorts,
  studentData,
  thesisLabel,
  usePagination,
} from "../../shared";

const timelyCategories = ["Lulus tepat waktu", "Tidak lulus tepat waktu", "Berpotensi lulus tepat waktu", "Berpotensi tidak lulus tepat waktu", "Belum dinilai"] as const;
const timelyOrder = ["Lulus tepat waktu", "Tidak lulus tepat waktu", "Berpotensi lulus tepat waktu", "Berpotensi tidak lulus tepat waktu", "Belum dinilai"];
const timelyStatusLabel = (student: Student) => student.timelyStatus === "Belum dapat diproyeksikan" || !student.timelyStatus ? "Belum dinilai" : student.timelyStatus;


function PotentialSummary({ onNavigate, onSelect }: { onNavigate: (page: Page) => void; onSelect: (student: Student, origin: "potential") => void }) {
  const [cohort, setCohort] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const scopedStudents = studentData.filter((s) => !cohort || s.cohort === cohort);
  const students = scopedStudents.filter((s) => (!statusFilter || timelyStatusLabel(s) === statusFilter) && `${s.name} ${s.nim}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => timelyOrder.indexOf(timelyStatusLabel(a)) - timelyOrder.indexOf(timelyStatusLabel(b)) || b.semester - a.semester || a.nim.localeCompare(b.nim));
  const paged = usePagination(students, `${cohort}/${statusFilter}/${search}`);
  return (
    <>
      <Header title="Kelulusan Tepat Waktu" subtitle="Target 48 bulan" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Dashboard", onClick: () => onNavigate("home") }, { label: "Kelulusan Tepat Waktu" }]} backLabel="Kembali ke Dashboard" onBack={() => onNavigate("home")} />
        <section className="filter-bar">
          <div className="filter-heading"><span className="filter-icon"><Icon name="calendar" /></span><div><b>Filter data</b><small>Pilih angkatan dan status monitoring untuk melihat daftar mahasiswa.</small></div></div>
          <div className="filter-controls"><Filter label="Semua angkatan" value={cohort} options={cohorts} onChange={setCohort} /><span className="select-wrap"><select aria-label="Status kelulusan tepat waktu" className="filter-select" value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}><option value="">Semua status</option>{timelyCategories.map((item) => <option key={item}>{item}</option>)}</select></span></div>
        </section>
        <section className="kp01-criteria" aria-label="Kriteria On The Track">
          <h3>KRITERIA ON THE TRACK</h3>
          <div className="kp01-criteria-grid">
            <div><strong>NILAI LENGKAP</strong><small>Semua mata kuliah mempunyai nilai</small></div>
            <div><strong>TANPA NILAI E</strong><small>Tidak ada mata kuliah nilai E</small></div>
            <div><strong>NILAI D</strong><small>Maksimal 21 SKS bernilai D</small></div>
            <div><strong>IPK</strong><small>Minimal 2.00</small></div>
          </div>
        </section>
        <div className="section-title-row"><div><h2>Yang perlu segera diketahui</h2><p>{cohort ? `Angkatan ${cohort}` : "Seluruh mahasiswa aktif"} · ringkasan tidak berubah saat daftar difilter berdasarkan status.</p></div></div>
        <section className="potential-metrics">
          <MetricCard icon="graduation" label="Lulus tepat waktu" value={`${scopedStudents.filter((s) => s.timelyStatus === "Lulus tepat waktu").length}`} note="Mahasiswa yang lulus dalam 48 bulan" tone="cyan-tone" />
          <MetricCard icon="clock" label="Tidak tepat waktu" value={`${scopedStudents.filter((s) => s.timelyStatus === "Tidak lulus tepat waktu").length}`} note="Mahasiswa yang lulus melewati 48 bulan" tone="gold-tone" />
          <MetricCard icon="chart" label="Potensi lulus tepat waktu" value={`${scopedStudents.filter((s) => s.timelyStatus === "Berpotensi lulus tepat waktu").length}`} note="Potensi menyelesaikan studi tepat waktu" tone="blue-tone" />
          <MetricCard icon="document" label="Potensi tidak lulus tepat waktu" value={`${scopedStudents.filter((s) => s.timelyStatus === "Berpotensi tidak lulus tepat waktu").length}`} note="Potensi menyelesaikan studi melewati batas" tone="gold-tone" />
        </section>
        <section className="panel table-panel student-table-panel kp01-table-panel">
          <div className="table-toolbar"><div><h2>Daftar mahasiswa</h2><p>Semester lebih tinggi didahulukan, lalu NIM.</p></div><div className="search-box"><Icon name="search" size={18} /><input aria-label="Cari mahasiswa dengan nama atau NIM" placeholder="Cari nama atau NIM..." value={search} onChange={(event) => setSearch(event.target.value)} /></div></div>
          <div className="table-scroll"><table><thead><tr><th>Nama mahasiswa</th><th>NIM</th><th>Semester</th><th>Status</th><th>Skripsi</th><th></th></tr></thead>
            <tbody>{paged.rows.map((student) => {
              const status = timelyStatusLabel(student);
              const tone = status === "Lulus tepat waktu" || status === "Berpotensi lulus tepat waktu" ? "done" : status === "Belum dinilai" ? "pending" : "failed";
              return <tr key={student.id}><td><StudentIdentity student={student} /></td><td className="mono">{student.nim}</td><td>Semester {status === "Lulus tepat waktu" && student.semester > 8 ? 8 : student.semester}</td><td><span className={`completion-badge ${tone}`}>{status}</span></td><td>{thesisLabel(student)}</td><td><button className="row-button min-h-11 min-w-11" aria-label={`Lihat profil ${student.name}`} onClick={() => onSelect(student, "potential")}><Icon name="chevron" size={18} /></button></td></tr>;
            })}</tbody>
          </table></div>
          {paged.controls}
        </section>
      </main>
    </>
  );
}

export { PotentialSummary };
