import {
  type Page,
  type Student,
  GuidanceTable,
  Header,
  Icon,
  PageNavigation,
  ProfilePhoto,
  TranscriptTable,
  getStudentPhoto,
  getThesisInfo,
} from "../../shared";
import { CompletionProfileDetails } from "../kp03/KetuntasanStudi";

function StudentProfile({ student, origin, onNavigate }: { student: Student; origin: "potential" | "completion"; onNavigate: (page: Page) => void }) {
  const originLabel = origin === "potential" ? "Kelulusan Tepat Waktu" : "Ketuntasan Studi";
  const showThesis = student.semester >= 7 || student.sks >= 110;
  const thesis = getThesisInfo(student);
  const monitoring = origin === "potential" ? student.timelyStatus : student.completionStatus;
  const displayMonitoring = monitoring === "Belum dapat diproyeksikan" ? "Belum dinilai" : monitoring;
  const isTimelyGraduateView = origin === "potential" && student.timelyStatus === "Lulus tepat waktu";
  const isGraduatedInKp01 = origin === "potential" && student.timelyStatus === "Lulus tepat waktu";
  const displayAcademicStatus = origin === "potential"
    ? isGraduatedInKp01 ? "Alumni" : "Aktif"
    : student.academicStatus;
  const showMonitoringReasons = origin === "potential"
    && (student.onTrack === false || student.monitoringStatus === "Berisiko")
    && Boolean(student.monitoringReasons?.length);
  const displaySemester = isTimelyGraduateView && student.semester > 8 ? 8 : student.semester;
  const displayStudyDuration = isTimelyGraduateView && student.semester > 8 ? "48 bulan · 4 tahun" : student.studyDuration;
  const tone = origin === "potential"
    ? monitoring?.startsWith("Lulus") || monitoring?.startsWith("Berpotensi lulus") ? "done" : monitoring === "Belum dapat diproyeksikan" ? "pending" : "failed"
    : monitoring?.includes("tidak") || monitoring?.startsWith("Tidak") ? "failed" : monitoring?.startsWith("Belum") ? "pending" : "done";
  const urgency = student.urgency ?? "neutral";
  const urgencyLabel = { danger: "TINGGI", warning: "SEDANG", neutral: "NORMAL" }[urgency];
  return (
    <>
      <Header title="Profil Mahasiswa" subtitle="Informasi akademik dan progres studi mahasiswa" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Dashboard", onClick: () => onNavigate("home") }, { label: originLabel, onClick: () => onNavigate(origin) }, { label: student.name }]} backLabel={`Kembali ke ${originLabel}`} onBack={() => onNavigate(origin)} />
        <section className={`profile-hero panel student-profile-hero ${origin === "completion" ? "kp03-student-profile-hero" : ""}`}>
          <ProfilePhoto key={student.id} url={getStudentPhoto(student)} initials={student.initials} color={student.color} />
          {origin === "potential" ? (
            <div className="profile-main min-w-0">
              <div className="profile-title flex-wrap"><h2>{student.name}</h2></div>
              <p>NIM {student.nim} · {displayAcademicStatus}</p>
              <div className="contact-row flex-wrap break-all">
                <span><Icon name="phone" size={16} />{student.phone}</span>
                <span><Icon name="mail" size={16} />{student.email}</span>
              </div>
            </div>
          ) : (
            <div className="student-profile-main">
              <h2>{student.name}</h2>
              <div className="student-profile-info-row">
                <span>{student.nim}</span>
                <span>{displayAcademicStatus}</span>
                <span>{student.gender}</span>
                <span>{student.phone}</span>
              </div>
              <div className="student-profile-info-row">
                <span>{student.email}</span>
                <span>Dosen DPA: {student.dpa}</span>
              </div>
            </div>
          )}
          <div className="student-profile-actions">
            {origin === "completion" && <span className={`student-profile-urgency ${urgency}`}>URGENSI: {urgencyLabel}</span>}
            <span className={`completion-badge ${tone}`}>{displayMonitoring}</span>
          </div>
        </section>
        {origin === "completion" && <CompletionProfileDetails student={student} />}
        {origin === "potential" && <section className="student-profile-layout">
          <div className="student-profile-left">
            <article className="panel student-basic-card">
              <div className="panel-head detail-head"><div className="section-icon blue-tone"><Icon name="users" /></div><div><h3>Informasi Mahasiswa</h3></div></div>
              <div className="basic-info-list">
                <div><small>Jenis kelamin</small><b>{student.gender}</b></div>
                <div><small>Angkatan</small><b>{student.cohort}</b></div>
                <div><small>Semester</small><b>{displaySemester}</b></div>
                <div><small>Dosen DPA</small><b>{student.dpa}</b></div>
                <div><small>Total SKS</small><b>{student.sks} SKS</b></div>
                <div><small>IPK</small><b>{student.ipk}</b></div>
                <div><small>{displayAcademicStatus === "Alumni" ? "Masa studi saat lulus" : "Masa studi saat ini"}</small><b>{displayStudyDuration}</b></div>
                <div><small>Status monitoring akademik</small><b>{student.monitoringStatus}</b></div>
              </div>
              {showMonitoringReasons && <div className="kp01-monitoring-reasons">
                <h4>Alasan belum on track / faktor risiko</h4>
                <ul>{student.monitoringReasons?.map((reason, index) => <li key={`${student.id}-${index}`}>{reason}</li>)}</ul>
              </div>}
            </article>
            {showThesis && <section className="panel thesis-card">
              <div className="panel-head detail-head"><div className="section-icon gold-tone"><Icon name="briefcase" /></div><div><h3>Tugas Akhir</h3><p>Progres penyelesaian skripsi mahasiswa</p></div></div>
              {student.thesisTitle ? <div className="thesis-content"><div className="thesis-title"><small>Sudah memiliki judul</small><h3>{student.thesisTitle}</h3></div><div className="thesis-stats"><div><small>Mulai mengerjakan</small><b>{student.thesisStart}</b></div><div><small>Lama pengerjaan</small><b>{thesis?.duration}</b></div><div><small>Bimbingan ({thesis?.activity})</small><b>{student.guidanceTotal} kali · {thesis?.frequency} kali/bulan</b></div><div><small>Bimbingan terakhir</small><b>{student.lastGuidance}</b></div></div><details><summary className="min-h-11 cursor-pointer py-3 font-semibold text-blue-800">Riwayat bimbingan</summary><GuidanceTable student={student} /></details></div> : <div className="no-thesis"><span><Icon name="briefcase" size={25} /></span><div><b>Belum memiliki judul</b><p>Belum ada judul tugas akhir tercatat.</p></div></div>}
            </section>}
          </div>
          <div className="student-profile-right"><TranscriptTable key={student.id} student={student} compact /></div>
        </section>}
      </main>
    </>
  );
}

function TranscriptPage({ student, onNavigate }: { student: Student; onNavigate: (page: Page) => void }) {
  return (
    <>
      <Header title="Transkrip Akademik" subtitle={`Rekap hasil studi ${student.name}`} />
      <main className="page-content">
        <PageNavigation items={[{ label: "Profil Mahasiswa", onClick: () => onNavigate("studentProfile") }, { label: student.name, onClick: () => onNavigate("studentProfile") }, { label: "Transkrip" }]} backLabel="Kembali ke Profil Mahasiswa" onBack={() => onNavigate("studentProfile")} />
        <section className="transcript-summary"><div><span>{student.initials}</span><div><h2>{student.name}</h2><p>{student.nim} · Semester {student.semester}</p></div></div><div><span><small>IPK</small><b>{student.ipk}</b></span><span><small>Total SKS</small><b>{student.sks}</b></span><span><small>Status</small><b>{student.academicStatus}</b></span><span><small>On track</small><b>{student.onTrack ? "Ya" : "Tidak"}</b></span></div></section>
        <section className="completion-criteria academic-criteria transcript-criteria">
          <div><b>{student.unfinishedCourses === 0 ? "✓" : "!"}</b><span><strong>Nilai lengkap</strong><small>{student.unfinishedCourses === 0 ? "Semua mata kuliah memiliki nilai." : `${student.unfinishedCourses} mata kuliah belum memiliki nilai.`}</small></span></div>
          <div><b>{student.eCredits === 0 ? "✓" : "!"}</b><span><strong>Nilai E</strong><small>{student.eCredits === 0 ? "Tidak ada nilai E." : `${student.eCredits} SKS bernilai E.`}</small></span></div>
          <div><b>{student.dCredits! <= 21 ? "✓" : "!"}</b><span><strong>Nilai D</strong><small>{student.dCredits} dari maksimal 21 SKS.</small></span></div>
          <div><b>{Number(student.ipk.replace(",", ".")) >= 2 ? "✓" : "!"}</b><span><strong>IPK</strong><small>{student.ipk} dari minimal 2,00.</small></span></div>
        </section>
        <TranscriptTable student={student} />
      </main>
    </>
  );
}

function AttendancePage({ student, onNavigate }: { student: Student; onNavigate: (page: Page) => void }) {
  const courses = ["Manajemen Strategik", "Riset Pemasaran", "Perilaku Organisasi", "Kewirausahaan Digital", "Analisis Data Bisnis", "Seminar Manajemen"];
  return (
    <>
      <Header title="Rincian Presensi" subtitle={`Kehadiran per mata kuliah · ${student.name}`} />
      <main className="page-content">
        <PageNavigation items={[{ label: "Profil Mahasiswa", onClick: () => onNavigate("studentProfile") }, { label: student.name, onClick: () => onNavigate("studentProfile") }, { label: "Presensi" }]} backLabel="Kembali ke Profil Mahasiswa" onBack={() => onNavigate("studentProfile")} />
        <section className="attendance-overview panel"><span><Icon name="calendar" size={26} /></span><div><small>Rata-rata kehadiran</small><h2>{student.attendance}%</h2><p>Semester Ganjil 2026/2027</p></div><div className="attendance-ring" style={{ background: `conic-gradient(#245fd1 ${student.attendance}%, #e8edf5 0)` }}><i></i></div></section>
        <section className="panel attendance-list"><div className="table-toolbar"><div><h2>Kehadiran per mata kuliah</h2><p>Rekap pertemuan semester berjalan</p></div></div>{courses.map((course, index) => { const percent = Math.max(70, student.attendance - index * 2 + 5); return <div className="attendance-row" key={course}><div><b>{course}</b><small>{12 - index % 2} dari 14 pertemuan</small></div><span><i style={{ width: `${percent}%` }}></i></span><strong>{percent}%</strong></div>; })}</section>
      </main>
    </>
  );
}

function GuidancePage({ student, onNavigate }: { student: Student; onNavigate: (page: Page) => void }) {
  const thesis = getThesisInfo(student);
  const total = student.guidanceTotal ?? 0;
  return (
    <>
      <Header title="History Bimbingan" subtitle={`Riwayat konsultasi tugas akhir · ${student.name}`} />
      <main className="page-content">
        <PageNavigation items={[{ label: "Profil Mahasiswa", onClick: () => onNavigate("studentProfile") }, { label: student.name, onClick: () => onNavigate("studentProfile") }, { label: "History Bimbingan" }]} backLabel="Kembali ke Profil Mahasiswa" onBack={() => onNavigate("studentProfile")} />
        <section className="guidance-hero panel"><span><Icon name="briefcase" size={26} /></span><div><small>Judul tugas akhir</small><h2>{student.thesisTitle}</h2><p>Total bimbingan: <b>{total} kali</b> · Frekuensi: <b>{thesis?.frequency} kali/bulan ({thesis?.activity})</b> · Lama pengerjaan: <b>{thesis?.duration}</b></p></div></section>
        <section className="panel table-panel"><GuidanceTable student={student} /></section>
      </main>
    </>
  );
}

export { StudentProfile, TranscriptPage, AttendancePage, GuidancePage };
