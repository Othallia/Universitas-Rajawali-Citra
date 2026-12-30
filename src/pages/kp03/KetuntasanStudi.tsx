import { useMemo, useState } from "react";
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
  usePagination,
} from "../../shared";

const completionCategories = [
  "Berpotensi tuntas",
  "Berpotensi tidak tuntas",
  "Tidak mungkin tuntas",
] as const;

const durations = ["4–5 tahun", "5–6 tahun", "6–7 tahun"] as const;

const thesisFilterOptions = ["Sudah berjudul", "Belum berjudul"] as const;

const urgencyOrder: Record<NonNullable<Student["urgency"]>, number> = {
  danger: 0,
  warning: 1,
  neutral: 2,
};

const urgencyLabel: Record<NonNullable<Student["urgency"]>, string> = {
  danger: "TINGGI",
  warning: "SEDANG",
  neutral: "NORMAL",
};

function durationGroup(months: number) {
  if (months <= 60) return durations[0];
  if (months <= 72) return durations[1];
  return durations[2];
}

function getThesisFilterValue(student: Student): (typeof thesisFilterOptions)[number] {
  return student.thesisTitle ? "Sudah berjudul" : "Belum berjudul";
}

function CompletionSummary({
  onNavigate,
  onSelect,
}: {
  onNavigate: (page: Page) => void;
  onSelect: (student: Student, origin: "completion") => void;
}) {
  const [tab, setTab] = useState<"all" | "thesis">("all");
  const [cohort, setCohort] = useState("");
  const [duration, setDuration] = useState("");
  const [status, setStatus] = useState("");
  const [thesisFilter, setThesisFilter] = useState("");
  const [search, setSearch] = useState("");

  const baseStudents = useMemo(() => {
    return studentData
      .filter((s) => {
        const months = s.semester * 6;
        if (s.academicStatus !== "Aktif") return false;
        if (months <= 48) return false;
        if (cohort && s.cohort !== cohort) return false;
        if (duration && duration !== durationGroup(months)) return false;
        return true;
      })
      .sort(
        (a, b) =>
          (urgencyOrder[a.urgency ?? "neutral"] ?? 2) -
            (urgencyOrder[b.urgency ?? "neutral"] ?? 2) ||
          (a.remainingMonths ?? 999) - (b.remainingMonths ?? 999) ||
          b.semester - a.semester,
      );
  }, [cohort, duration]);

  const totalStudents = baseStudents.length;
  const potential = baseStudents.filter(
    (s) => s.completionStatus === "Berpotensi tuntas",
  ).length;
  const atRisk = baseStudents.filter(
    (s) => s.completionStatus === "Berpotensi tidak tuntas",
  ).length;
  const impossible = baseStudents.filter(
    (s) => s.completionStatus === "Tidak mungkin tuntas",
  ).length;

  const filteredStudents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return baseStudents.filter((s) => {
      if (tab === "thesis" && s.sks < 110) return false;
      if (tab === "all" && status && s.completionStatus !== status) return false;
      if (tab === "thesis" && thesisFilter && getThesisFilterValue(s) !== thesisFilter) {
        return false;
      }
      if (!q) return true;
      return `${s.name} ${s.nim} ${s.thesisTitle ?? ""}`
        .toLowerCase()
        .includes(q);
    });
  }, [baseStudents, tab, status, thesisFilter, search]);

  const cohortOptions = useMemo(
    () => cohorts.filter((c) => studentData.some((s) => s.cohort === c && s.semester > 8)),
    [],
  );

  const paged = usePagination(
    filteredStudents,
    `${tab}/${cohort}/${duration}/${status}/${thesisFilter}/${search}`,
    10,
  );

  const resetFilters = () => {
    setCohort("");
    setDuration("");
    setStatus("");
    setThesisFilter("");
    setSearch("");
  };

  return (
    <>
      <Header
        title="Ketuntasan Studi"
        subtitle="Mahasiswa dengan masa studi di atas 4 tahun, batas tuntas 7 tahun"
      />
      <main className="page-content">
        <PageNavigation
          items={[
            { label: "Dashboard", onClick: () => onNavigate("home") },
            { label: "Ketuntasan Studi" },
          ]}
          backLabel="Kembali ke Dashboard"
          onBack={() => onNavigate("home")}
        />

        <section className="filter-bar">
          <div className="filter-heading">
            <span className="filter-icon">
              <Icon name="calendar" />
            </span>
            <div>
              <b>Filter data</b>
              <small>Pilih angkatan dan masa studi untuk memantau ketuntasan</small>
            </div>
          </div>
          <div className="filter-controls">
            <Filter
              label="Semua angkatan"
              value={cohort}
              options={cohortOptions}
              onChange={setCohort}
            />
            <Filter
              label="Semua masa studi"
              value={duration}
              options={[...durations]}
              onChange={setDuration}
            />
            {(cohort || duration || status || thesisFilter || search) && (
              <button type="button" className="reset-button" onClick={resetFilters}>
                Reset
              </button>
            )}
          </div>
        </section>

        <section className="completion-metrics">
          <MetricCard
            icon="users"
            label="Total mahasiswa"
            value={`${totalStudents}`}
            note="Masa studi > 4 tahun"
            tone="blue-tone"
          />
          <MetricCard
            icon="graduation"
            label="Berpotensi tuntas"
            value={`${potential}`}
            suffix={`${percentOf(potential, totalStudents)}%`}
            note="On the track & SKS terkejar"
            tone="cyan-tone"
          />
          <MetricCard
            icon="clock"
            label="Berpotensi tidak tuntas"
            value={`${atRisk}`}
            suffix={`${percentOf(atRisk, totalStudents)}%`}
            note="Perlu intervensi akademik"
            tone="gold-tone"
          />
          <MetricCard
            icon="document"
            label="Tidak mungkin tuntas"
            value={`${impossible}`}
            suffix={`${percentOf(impossible, totalStudents)}%`}
            note="Sisa SKS / waktu tidak mencukupi"
            tone="blue-tone"
          />
        </section>

        <section className="panel table-panel student-table-panel">
          <div className="table-tabs" role="tablist" aria-label="Mode tampilan ketuntasan">
            <button
              type="button"
              role="tab"
              aria-selected={tab === "all"}
              className={tab === "all" ? "active" : ""}
              onClick={() => setTab("all")}
            >
              Semua Mahasiswa
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={tab === "thesis"}
              className={tab === "thesis" ? "active" : ""}
              onClick={() => setTab("thesis")}
            >
              Skripsi (SKS &gt;= 110)
            </button>
          </div>

          <div className="table-toolbar">
            <div className="search-box">
              <Icon name="search" size={18} />
              <input
                aria-label="Cari nama, NIM, atau judul skripsi"
                placeholder={
                  tab === "thesis"
                    ? "Cari nama, NIM, atau judul skripsi..."
                    : "Cari nama atau NIM..."
                }
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {tab === "all" ? (
              <Filter
                label="Semua status"
                value={status}
                options={[...completionCategories]}
                onChange={setStatus}
              />
            ) : (
              <Filter
                label="Semua judul"
                value={thesisFilter}
                options={[...thesisFilterOptions]}
                onChange={setThesisFilter}
              />
            )}
          </div>

          <div className="table-scroll">
            {tab === "all" ? (
              <table>
                <thead>
                  <tr>
                    <th>Mahasiswa</th>
                    <th>NIM</th>
                    <th>Masa studi</th>
                    <th>Sisa waktu</th>
                    <th>Urgensi</th>
                    <th>SKS / Sisa SKS</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.rows.map((student) => {
                    const remainingSks = Math.max(0, 144 - student.sks);
                    const urg = student.urgency ?? "neutral";
                    const statusTone =
                      student.completionStatus === "Tuntas studi" ||
                      student.completionStatus === "Berpotensi tuntas"
                        ? "done"
                        : student.completionStatus === "Berpotensi tidak tuntas" ||
                            student.completionStatus === "Cuti"
                          ? "pending"
                          : "failed";

                    return (
                      <tr className={`urgency-row ${urg}`} key={student.id}>
                        <td>
                          <StudentIdentity student={student} showEmail={false} />
                        </td>
                        <td className="mono">{student.nim}</td>
                        <td>
                          <b className="duration-text">{student.studyDuration}</b>
                        </td>
                        <td>
                          {student.academicStatus === "Alumni"
                            ? "Selesai"
                            : formatMonths(student.remainingMonths ?? 0)}
                        </td>
                        <td>
                          <span className={`urgency-badge ${urg}`}>
                            {urgencyLabel[urg]}
                          </span>
                        </td>
                        <td>
                          <b>
                            {student.sks} / {remainingSks}
                          </b>
                        </td>
                        <td>
                          <span className={`completion-badge ${statusTone}`}>
                            {student.completionStatus}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="row-action min-h-11"
                            aria-label={`Lihat profil ${student.name}`}
                            onClick={() => onSelect(student, "completion")}
                          >
                            <span>Lihat profil</span>
                            <Icon name="chevron" size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Mahasiswa</th>
                    <th>NIM</th>
                    <th>Judul skripsi</th>
                    <th>Sisa waktu</th>
                    <th>Urgensi</th>
                    <th>Total SKS</th>
                    <th>Status</th>
                    <th>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.rows.map((student) => {
                    const urg = student.urgency ?? "neutral";
                    const statusTone =
                      student.completionStatus === "Tuntas studi" ||
                      student.completionStatus === "Berpotensi tuntas"
                        ? "done"
                        : student.completionStatus === "Berpotensi tidak tuntas" ||
                            student.completionStatus === "Cuti"
                          ? "pending"
                          : "failed";

                    return (
                      <tr className={`urgency-row ${urg}`} key={student.id}>
                        <td>
                          <StudentIdentity student={student} showEmail={false} />
                        </td>
                        <td className="mono">{student.nim}</td>
                        <td>
                          <span className={student.thesisTitle ? "thesis-ready" : "thesis-missing"}>
                            {student.thesisTitle ?? "-"}
                          </span>
                        </td>
                        <td>
                          {student.academicStatus === "Alumni"
                            ? "Selesai"
                            : formatMonths(student.remainingMonths ?? 0)}
                        </td>
                        <td>
                          <span className={`urgency-badge ${urg}`}>
                            {urgencyLabel[urg]}
                          </span>
                        </td>
                        <td>
                          <b>{student.sks}</b>
                        </td>
                        <td>
                          <span className={`completion-badge ${statusTone}`}>
                            {student.completionStatus}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="row-action min-h-11"
                            aria-label={`Lihat profil ${student.name}`}
                            onClick={() => onSelect(student, "completion")}
                          >
                            <span>Lihat profil</span>
                            <Icon name="chevron" size={18} />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            )}
          </div>
          {paged.controls}
        </section>
      </main>
    </>
  );
}

function CompletionProfileDetails({ student }: { student: Student }) {
  const thesis = getThesisInfo(student);
  const remainingSks = Math.max(0, 144 - student.sks);
  const hasThesis = Boolean(student.thesisTitle?.trim());
  const hasGuidance = (student.guidanceTotal ?? 0) > 0;
  const attendancePct = Math.max(0, Math.min(100, Number(student.attendance) || 0));

  return (
    <>
      <section className="completion-profile-metrics figma-profile-metrics kp03-profile-metrics">
        <article>
          <small>Masa studi</small>
          <b>{formatMonths(student.semester * 6)}</b>
        </article>
        <article>
          <small>Sisa waktu</small>
          <b>
            {student.academicStatus === "Alumni"
              ? "Sudah lulus"
              : formatMonths(student.remainingMonths ?? 0)}
          </b>
        </article>
        <article>
          <small>Total SKS</small>
          <b>{student.sks}</b>
        </article>
        <article>
          <small>Sisa SKS</small>
          <b>{remainingSks}</b>
        </article>
        <article className="combined-profile-metrics">
          <div className="profile-metric">
            <small>Status Aktif</small>
            <b>{student.academicStatus}</b>
          </div>
          <div className="profile-metric">
            <small>IPK</small>
            <b>{student.ipk}</b>
          </div>
          <div className="profile-metric attendance-metric">
            <div className="attendance-metric-heading">
              <small>Presensi</small>
              <b>{attendancePct}%</b>
            </div>
            <div className="attendance-bar" aria-hidden="true">
              <i style={{ width: `${attendancePct}%` }} />
            </div>
          </div>
        </article>
      </section>

      <section className="completion-profile-layout figma-profile-layout kp03-profile-layout">
        <TranscriptTable key={student.id} student={student} compact />

        <section className="panel thesis-card figma-thesis-card">
          <div className="figma-thesis-head">
            <h3>Skripsi</h3>
            {hasThesis && <p>{student.thesisTitle}</p>}
          </div>

          <div className="figma-thesis-stats">
            <div>
              <small>Mulai</small>
              <b>{hasThesis ? student.thesisStart || "-" : "-"}</b>
            </div>
            <div>
              <small>Lama pengerjaan</small>
              <b>{hasThesis ? thesis?.duration || "-" : "-"}</b>
            </div>
            <div>
              <small>Total bimbingan</small>
              <b>
                {hasThesis && hasGuidance
                  ? `${student.guidanceTotal} kali (${thesis?.frequency ?? 0} kali/bulan)`
                  : "-"}
              </b>
            </div>
          </div>

          <div className="figma-guidance-section">
            <small className="figma-guidance-title">Riwayat bimbingan</small>

            <div className="figma-guidance-table">
              <div className="figma-guidance-header">
                <span>TANGGAL</span>
                <span>DOSEN PEMBIMBING</span>
                <span>CATATAN PROGRES</span>
              </div>

              {hasThesis && hasGuidance ? (
                <GuidanceTable student={student} compact />
              ) : (
                <div className="figma-guidance-empty">Belum ada data bimbingan</div>
              )}
            </div>
          </div>
        </section>
      </section>
    </>
  );
}

export { CompletionSummary, CompletionProfileDetails };