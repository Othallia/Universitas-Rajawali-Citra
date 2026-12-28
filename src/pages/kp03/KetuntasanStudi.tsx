import { useState } from "react";
import {
  type Page,
  type Student,
  Filter,
  GuidanceTable,
  Header,
  Icon,
  MetricCard,
  PageNavigation,
  StudentIdentity,
  TranscriptTable,
  cohorts,
  formatMonths,
  getThesisInfo,
  percentOf,
  studentData,
  thesisLabel,
  usePagination,
} from "../../shared";

const completionCategories = ["Berpotensi tuntas", "Berpotensi tidak tuntas", "Tidak mungkin tuntas", "Tuntas studi", "Tidak tuntas studi", "Cuti"] as const;



function CompletionSummary({ onNavigate, onSelect }: { onNavigate: (page: Page) => void; onSelect: (student: Student, origin: "completion") => void }) {
  const [cohort, setCohort] = useState("");
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("");
  const [thesis, setThesis] = useState("");
  const [search, setSearch] = useState("");
  const durations = ["49–60 bulan", "61–72 bulan", "73–83 bulan", "84 bulan atau lebih"];
  const durationGroup = (months: number) => durations[months <= 60 ? 0 : months <= 72 ? 1 : months < 84 ? 2 : 3];
  const urgencyOrder = { danger: 0, warning: 1, neutral: 2 };
  const students = studentData
    .filter((s) => s.semester * 6 > 48 && (!cohort || s.cohort === cohort) && (!duration || duration === durationGroup(s.semester * 6)) && (!status || status === s.completionStatus) && (!thesis || thesis === thesisLabel(s)) && `${s.name} ${s.nim} ${s.thesisTitle ?? ""}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => urgencyOrder[a.urgency!] - urgencyOrder[b.urgency!] || b.semester - a.semester);
  const totalStudents = students.length;
  const potential = students.filter((student) => student.completionStatus === "Berpotensi tuntas").length;
  const atRisk = students.filter((student) => student.completionStatus === "Berpotensi tidak tuntas").length;
  const impossible = students.filter((student) => student.completionStatus === "Tidak mungkin tuntas").length;
  const potentialPercent = percentOf(potential, totalStudents);
  const cohortLabel = cohort ? `angkatan ${cohort}` : "seluruh angkatan";
  const paged = usePagination(students, `${cohort}/${duration}/${status}/${thesis}/${search}`, 10);
  return (
    <>
      <Header title="Ketuntasan Studi" subtitle="Pantau potensi ketuntasan studi mahasiswa pada setiap angkatan" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Dashboard", onClick: () => onNavigate("home") }, { label: "Ketuntasan Studi" }]} backLabel="Kembali ke Dashboard" onBack={() => onNavigate("home")} />
        <section className="filter-bar">
          <div className="filter-heading"><span className="filter-icon"><Icon name="calendar" /></span><div><b>Filter data</b><small>Pilih angkatan dan masa studi untuk melihat potensi ketuntasan</small></div></div>
          <div className="filter-controls"><Filter label="Semua angkatan" value={cohort} options={cohorts.filter((c) => studentData.some((s) => s.cohort === c && s.semester > 8))} onChange={setCohort} /><Filter label="Semua masa studi" value={duration} options={durations} onChange={setDuration} /><Filter label="Semua status" value={status} options={completionCategories} onChange={setStatus} /><Filter label="Semua status judul" value={thesis} options={["Sudah memiliki judul", "Belum memiliki judul"]} onChange={setThesis} /></div>
        </section>
        <section className="completion-metrics">
          <MetricCard icon="users" label="Total mahasiswa" value={`${totalStudents}`} note="Masa studi di atas 48 bulan" tone="blue-tone" />
          <MetricCard icon="graduation" label="Berpotensi tuntas" value={`${potential}`} suffix={`${potentialPercent}%`} note="Dapat menyelesaikan studi sebelum 84 bulan" tone="cyan-tone" />
          <MetricCard icon="clock" label="Berpotensi tidak tuntas" value={`${atRisk}`} suffix={`${percentOf(atRisk, totalStudents)}%`} note="Indikator akademik perlu ditinjau" tone="gold-tone" />
          <MetricCard icon="document" label="Tidak mungkin tuntas" value={`${impossible}`} suffix={`${percentOf(impossible, totalStudents)}%`} note="Sisa SKS tidak dapat dikejar" tone="blue-tone" />
        </section>
        <section className="panel table-panel student-table-panel">
          <div className="table-toolbar"><div><h2>Mahasiswa {cohortLabel}</h2><p>Diurutkan berdasarkan urgensi, lalu kedekatan dengan batas 84 bulan.</p></div><div className="search-box"><Icon name="search" size={18} /><input aria-label="Cari nama, NIM, atau judul skripsi" placeholder="Nama, NIM, atau judul..." value={search} onChange={(e) => setSearch(e.target.value)} /></div></div>
          <div className="table-scroll"><table><thead><tr><th>Nama mahasiswa</th><th>NIM</th><th>Masa studi</th><th>SKS wajib</th><th>SKS / Sisa</th><th>Status</th><th>Skripsi</th><th></th></tr></thead>
            <tbody>{paged.rows.map((student) => {
              const remainingSks = Math.max(0, 144 - student.sks);
              const statusTone = student.completionStatus === "Tuntas studi" || student.completionStatus === "Berpotensi tuntas" ? "done" : student.completionStatus === "Berpotensi tidak tuntas" || student.completionStatus === "Cuti" ? "pending" : "failed";
              return <tr className={`urgency-row ${student.urgency}`} key={student.id}><td><StudentIdentity student={student} /></td><td className="mono">{student.nim}</td><td><b className="duration-text">{student.studyDuration}</b></td><td>144 SKS</td><td><b>{student.sks} / {remainingSks} SKS</b></td><td><span className={`completion-badge ${statusTone}`}>{student.completionStatus}</span></td><td><span className={student.thesisTitle ? "thesis-ready" : "thesis-missing"}>{thesisLabel(student)}</span></td><td><button className="row-button min-h-11 min-w-11" aria-label={`Lihat profil ${student.name}`} onClick={() => onSelect(student, "completion")}><Icon name="chevron" size={18} /></button></td></tr>;
            })}</tbody>
          </table></div>
          {paged.controls}
        </section>
      </main>
    </>
  );
}

function CompletionProfileDetails({ student }: { student: Student }) {
  const thesis = getThesisInfo(student);
  const showThesis = student.sks >= 110;
  const remainingSks = Math.max(0, 144 - student.sks);
  return (
    <>
      <section className="completion-profile-metrics">
        <article><small>Status ketuntasan</small><b>{student.completionStatus}</b></article>
        <article><small>Masa studi</small><b>{student.studyDuration}</b></article>
        <article><small>Sisa ke 84 bulan</small><b>{student.academicStatus === "Alumni" ? "Sudah lulus" : formatMonths(student.remainingMonths!)}</b></article>
        <article><small>IPK</small><b>{student.ipk}</b></article>
        <article><small>Total SKS</small><b>{student.sks} SKS</b><p>{remainingSks} SKS tersisa</p></article>
        <article><small>Presensi</small><b>{student.attendance}%</b><p>{student.attendance >= 85 ? "Kehadiran baik" : "Perlu ditingkatkan"}</p></article>
      </section>
      <section className="completion-profile-layout">
        <TranscriptTable key={student.id} student={student} compact />
        {showThesis ? <section className="panel thesis-card">
          <div className="panel-head detail-head"><div className="section-icon gold-tone"><Icon name="briefcase" /></div><div><h3>Skripsi</h3><p>Progres penyelesaian skripsi mahasiswa</p></div></div>
          {student.thesisTitle ? <div className="thesis-content"><div className="thesis-title"><small>Sudah memiliki judul</small><h3>{student.thesisTitle}</h3></div><div className="thesis-stats"><div><small>Mulai mengerjakan</small><b>{student.thesisStart}</b></div><div><small>Lama pengerjaan</small><b>{thesis?.duration}</b></div><div><small>Bimbingan ({thesis?.activity})</small><b>{student.guidanceTotal} kali · {thesis?.frequency} kali/bulan</b></div><div><small>Bimbingan terakhir</small><b>{student.lastGuidance}</b></div></div><details><summary className="min-h-11 cursor-pointer py-3 font-semibold text-blue-800">Riwayat bimbingan</summary><GuidanceTable student={student} /></details></div> : <div className="no-thesis"><span><Icon name="briefcase" size={25} /></span><div><b>Belum memiliki judul</b><p>Belum ada judul tugas akhir tercatat.</p></div></div>}
        </section> : <section className="panel thesis-card"><div className="panel-head detail-head"><div className="section-icon gold-tone"><Icon name="briefcase" /></div><div><h3>Skripsi</h3><p>Belum masuk tahap skripsi</p></div></div><div className="no-thesis"><span><Icon name="briefcase" size={25} /></span><div><b>Belum mencapai 110 SKS</b><p>Informasi skripsi ditampilkan setelah mahasiswa memenuhi 110 SKS.</p></div></div></section>}
      </section>
    </>
  );
}

export { CompletionSummary, CompletionProfileDetails };
