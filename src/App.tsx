import { ReactNode, useState } from "react";
import { alumniRecords } from "./alumniRecords";
import { studentRecords } from "./studentRecords";

type Page = "home" | "tracer" | "alumni" | "profile" | "workplaces" | "potential" | "completion" | "studentProfile" | "transcript" | "attendance" | "guidance";
type IconName =
  | "dashboard"
  | "users"
  | "document"
  | "chart"
  | "building"
  | "search"
  | "chevron"
  | "clock"
  | "briefcase"
  | "graduation"
  | "money"
  | "phone"
  | "mail"
  | "logout"
  | "arrow"
  | "calendar"
  | "map"
  | "close";

type Alumni = {
  id: number;
  name: string;
  initials: string;
  nim: string;
  gender: "Laki-laki" | "Perempuan";
  graduation: string;
  status: "Bekerja" | "S2" | "Bekerja dan S2" | "";
  phone: string;
  email: string;
  color: string;
  company?: string;
  field?: string;
  scope?: string;
  role?: string;
  jobType?: string;
  salary?: string;
  jobWait?: string;
  university?: string;
  program?: string;
  studyWait?: string;
};

type Student = {
  id: number;
  name: string;
  initials: string;
  nim: string;
  cohort: string;
  semester: number;
  gender: "Laki-laki" | "Perempuan";
  phone: string;
  email: string;
  dpa: string;
  graduationStatus: "Telat" | "";
  academicStatus: "Aktif" | "Alumni" | "Cuti" | "Tidak tuntas studi";
  thesisTitle?: string;
  thesisStart?: string;
  guidanceTotal?: number;
  lastGuidance?: string;
  attendance: number;
  sks: number;
  ipk: string;
  unfinishedCourses?: number;
  dCredits?: number;
  eCredits?: number;
  onTrack?: boolean;
  monitoringStatus?: "Aman" | "On track" | "Berisiko" | "Belum dinilai";
  monitoringReasons?: string[];
  graduationYears?: number;
  timelyStatus?: "Lulus tepat waktu" | "Tidak lulus tepat waktu" | "Berpotensi lulus tepat waktu" | "Berpotensi tidak lulus tepat waktu" | "Belum dapat diproyeksikan";
  studyDuration?: string;
  completionStatus?: "Tuntas studi" | "Tidak tuntas studi" | "Cuti" | "Berpotensi tuntas" | "Berpotensi tidak tuntas" | "Tidak mungkin tuntas";
  urgency?: "neutral" | "warning" | "danger";
  remainingMonths?: number;
  color: string;
};

const alumniDisplayNames = [
  "Winata Vano", "Giselle Elvano", "Althea Seraphine", "Kalandra Adhitama",
  "Zeya Maheswari", "Arion Baskara", "Freya Rosalind", "Aksara Dirgantara",
  "Celine Anindita", "Mahen Rajendra", "Liora Rinjani", "Xabiru Angkasa",
];
const alumniDisplayGenders: Alumni["gender"][] = [
  "Laki-laki", "Perempuan", "Perempuan", "Laki-laki",
  "Perempuan", "Laki-laki", "Perempuan", "Laki-laki",
  "Perempuan", "Laki-laki", "Perempuan", "Laki-laki",
];

function makeInitials(name: string) {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}

function makeEmailName(name: string) {
  return name.toLowerCase().replace(/\s+/g, ".");
}

const monthNames = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

function parseIdDate(value: string) {
  const [day, month, year] = value.split(" ");
  return new Date(Number(year), monthNames.indexOf(month), Number(day));
}

function formatIdDate(date: Date) {
  return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
}

function formatMonths(totalMonths: number) {
  if (totalMonths <= 0) return "Batas tercapai";
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  return [years ? `${years} tahun` : "", months ? `${months} bulan` : ""].filter(Boolean).join(" ");
}

function getThesisInfo(student: Student) {
  if (!student.thesisTitle || !student.thesisStart || !student.lastGuidance) return null;
  const start = parseIdDate(student.thesisStart);
  const last = parseIdDate(student.lastGuidance);
  const end = student.academicStatus === "Alumni" ? last : new Date(Math.max(Date.now(), last.getTime()));
  let months = (end.getFullYear() - start.getFullYear()) * 12 + end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();
  if (days < 0) {
    months -= 1;
    days += new Date(end.getFullYear(), end.getMonth(), 0).getDate();
  }
  const total = student.guidanceTotal ?? 0;
  const monthSpan = Math.max(1, (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24 * 30.44));
  const frequency = total / monthSpan;
  const dates = Array.from({ length: total }, (_, index) => {
    const ratio = total > 1 ? index / (total - 1) : 1;
    return formatIdDate(new Date(start.getTime() + (last.getTime() - start.getTime()) * ratio));
  }).reverse();
  return {
    duration: [months ? `${months} bulan` : "", `${days} hari`].filter(Boolean).join(" "),
    frequency: frequency.toFixed(1).replace(".", ","),
    activity: frequency >= 1 ? "Aktif" : "Kurang aktif",
    dates,
  };
}

function percentOf(value: number, total: number) {
  return total ? Math.round((value / total) * 100) : 0;
}

const alumniSeed: Alumni[] = ([
  {
    id: 1,
    name: "Nadia Kusuma",
    initials: "NK",
    nim: "2020110042",
    graduation: "Oktober 2024",
    status: "Bekerja",
    phone: "0812 3456 7890",
    email: "nadia.kusuma@alumni.urc.ac.id",
    company: "PT Bank Nusantara Digital",
    field: "Teknologi Finansial",
    scope: "Nasional",
    role: "Business Intelligence Analyst",
    jobType: "Karyawan",
    salary: "Rp 6.500.000",
    jobWait: "2 bulan",
    color: "#DDE9FF",
  },
  {
    id: 2,
    name: "Rizky Aditya",
    initials: "RA",
    nim: "2020110038",
    graduation: "Oktober 2024",
    status: "Bekerja dan S2",
    phone: "0813 8821 2304",
    email: "rizky.aditya@alumni.urc.ac.id",
    company: "PT Solusi Data Indonesia",
    field: "Teknologi Informasi",
    scope: "Nasional",
    role: "Data Engineer",
    jobType: "Karyawan",
    salary: "Rp 7.200.000",
    jobWait: "1 bulan",
    university: "Institut Teknologi Bandung",
    program: "Magister Sistem Informasi",
    studyWait: "8 bulan",
    color: "#D8F3EA",
  },
  {
    id: 3,
    name: "Aulia Rahman",
    initials: "AR",
    nim: "2020110051",
    graduation: "April 2024",
    status: "S2",
    phone: "0857 9210 4566",
    email: "aulia.rahman@alumni.urc.ac.id",
    university: "Universitas Gadjah Mada",
    program: "Magister Manajemen",
    studyWait: "4 bulan",
    color: "#FDEBCF",
  },
  {
    id: 4,
    name: "Michelle Tan",
    initials: "MT",
    nim: "2020110026",
    graduation: "April 2024",
    status: "Bekerja",
    phone: "0812 9034 1178",
    email: "michelle.tan@alumni.urc.ac.id",
    company: "PT Bank Nusantara Digital",
    field: "Perbankan",
    scope: "Nasional",
    role: "Product Associate",
    jobType: "Karyawan",
    salary: "Rp 6.800.000",
    jobWait: "3 bulan",
    color: "#F2E3FA",
  },
  {
    id: 5,
    name: "Dimas Pratama",
    initials: "DP",
    nim: "2020110019",
    graduation: "Oktober 2023",
    status: "Bekerja",
    phone: "0818 2217 6820",
    email: "dimas.pratama@alumni.urc.ac.id",
    company: "Rajawali Creative Studio",
    field: "Industri Kreatif",
    scope: "Lokal",
    role: "Founder & Creative Director",
    jobType: "Wirausaha",
    salary: "Rp 5.000.000",
    jobWait: "0 bulan",
    color: "#FFE2DC",
  },
  {
    id: 6,
    name: "Siti Nurhaliza",
    initials: "SN",
    nim: "2020110064",
    graduation: "Oktober 2023",
    status: "",
    phone: "0821 6678 0344",
    email: "siti.nurhaliza@alumni.urc.ac.id",
    color: "#DCECEF",
  },
  {
    id: 7,
    name: "Putri Maharani",
    initials: "PM",
    nim: "2020110071",
    graduation: "April 2024",
    status: "Bekerja dan S2",
    phone: "0813 4402 8911",
    email: "putri.maharani@alumni.urc.ac.id",
    company: "PT Solusi Data Indonesia",
    field: "Teknologi Informasi",
    scope: "Nasional",
    role: "Product Analyst",
    jobType: "Karyawan",
    salary: "Rp 6.200.000",
    jobWait: "2 bulan",
    university: "Universitas Indonesia",
    program: "Magister Ilmu Manajemen",
    studyWait: "10 bulan",
    color: "#E8E2FF",
  },
  {
    id: 8,
    name: "Fajar Ramadhan",
    initials: "FR",
    nim: "2019110033",
    graduation: "Oktober 2023",
    status: "Bekerja",
    phone: "0822 7310 5508",
    email: "fajar.ramadhan@alumni.urc.ac.id",
    company: "PT Bank Nusantara Digital",
    field: "Perbankan",
    scope: "Nasional",
    role: "Relationship Officer",
    jobType: "Karyawan",
    salary: "Rp 5.800.000",
    jobWait: "4 bulan",
    color: "#DFF2FF",
  },
  {
    id: 9,
    name: "Sarah Anindita",
    initials: "SA",
    nim: "2019110047",
    graduation: "April 2023",
    status: "S2",
    phone: "0851 9023 6741",
    email: "sarah.anindita@alumni.urc.ac.id",
    university: "Universitas Airlangga",
    program: "Magister Manajemen",
    studyWait: "5 bulan",
    color: "#FFE8F1",
  },
  {
    id: 10,
    name: "Bima Saputra",
    initials: "BS",
    nim: "2020110085",
    graduation: "Oktober 2024",
    status: "",
    phone: "0819 2201 7845",
    email: "bima.saputra@alumni.urc.ac.id",
    color: "#E5EDF5",
  },
  {
    id: 11,
    name: "Rani Oktaviani",
    initials: "RO",
    nim: "2019110062",
    graduation: "Oktober 2023",
    status: "Bekerja",
    phone: "0812 7634 9901",
    email: "rani.oktaviani@alumni.urc.ac.id",
    company: "PT Cakrawala Niaga Utama",
    field: "Perdagangan",
    scope: "Internasional",
    role: "Export Marketing Officer",
    jobType: "Karyawan",
    salary: "Rp 7.500.000",
    jobWait: "3 bulan",
    color: "#FFF0D9",
  },
  {
    id: 12,
    name: "Alifia Zahra",
    initials: "AZ",
    nim: "2019110079",
    graduation: "April 2023",
    status: "Bekerja dan S2",
    phone: "0856 6109 2244",
    email: "alifia.zahra@alumni.urc.ac.id",
    company: "Kantor Akuntan Publik Pratama",
    field: "Jasa Keuangan",
    scope: "Lokal",
    role: "Junior Auditor",
    jobType: "Karyawan",
    salary: "Rp 5.500.000",
    jobWait: "2 bulan",
    university: "Universitas Padjadjaran",
    program: "Magister Akuntansi",
    studyWait: "12 bulan",
    color: "#E1F6EC",
  },
] satisfies Omit<Alumni, "gender">[]).map((alumni, index) => {
  const name = alumniDisplayNames[index];
  return { ...alumni, name, gender: alumniDisplayGenders[index], initials: makeInitials(name), email: `${makeEmailName(name)}@alumni.urc.ac.id` };
});

const industries = ["Teknologi Informasi", "Perbankan", "Telekomunikasi", "Industri Kreatif", "Pendidikan", "Kesehatan", "Logistik", "Perdagangan"];
const alumniData: Alumni[] = alumniRecords.map((record, index) => {
  const isEntrepreneur = record.status === "Wirausaha";
  const isWorker = record.status === "Bekerja" || isEntrepreneur;
  const isStudy = record.status === "Studi lanjut";
  const cohort = Number(record.cohort);
  const industry = industries[index % industries.length];
  return {
    id: index + 1,
    name: record.name,
    initials: makeInitials(record.name),
    nim: record.nim,
    gender: record.gender,
    graduation: `Oktober ${cohort + 4}`,
    status: isWorker ? "Bekerja" : isStudy ? "S2" : "",
    phone: record.phone,
    email: record.email,
    color: ["#DDE9FF", "#D8F3EA", "#FDEBCF", "#F2E3FA", "#FFE2DC"][index % 5],
    ...(isWorker ? {
      company: isEntrepreneur ? "Usaha Mandiri" : `Institusi Alumni ${index + 1}`,
      field: isEntrepreneur ? "Wirausaha" : industry,
      scope: isEntrepreneur ? "Lokal" : "Nasional",
      role: isEntrepreneur ? "Pemilik Usaha" : "Profesional",
      jobType: isEntrepreneur ? "Wirausaha" : "Karyawan",
      salary: `Rp ${5000000 + (index % 6) * 1000000}`,
      jobWait: `${index % 9} bulan`,
    } : {}),
    ...(isStudy ? {
      university: "Universitas Indonesia",
      program: "Magister Informatika",
      studyWait: `${index % 12 + 1} bulan`,
    } : {}),
  };
});

const workplaceLocations: Record<string, string> = {
  "PT Bank Nusantara Digital": "Jakarta",
  "PT Solusi Data Indonesia": "Bandung",
  "Rajawali Creative Studio": "Cirebon",
  "PT Cakrawala Niaga Utama": "Jakarta",
  "Kantor Akuntan Publik Pratama": "Bandung",
};

const groupWorkplaces = (records: Alumni[]) => Object.values(records.reduce<Record<string, { name: string; location: string; fields: string[]; alumni: Alumni[] }>>((groups, alumni) => {
  if (!alumni.company) return groups;
  const group = groups[alumni.company] ?? { name: alumni.company, location: workplaceLocations[alumni.company] ?? "Indonesia", fields: [], alumni: [] };
  if (alumni.field && !group.fields.includes(alumni.field)) group.fields.push(alumni.field);
  group.alumni.push(alumni);
  groups[alumni.company] = group;
  return groups;
}, {})).sort((a, b) => b.alumni.length - a.alumni.length);

function parseNumber(value?: string) {
  return Number((value ?? "").replace(/[^0-9]/g, "")) || 0;
}

const semesterByCohort: Record<string, number> = {
  "2020": 13,
  "2021": 11,
  "2022": 9,
  "2023": 7,
  "2024": 5,
  "2025": 3,
  "2026": 1,
};

const dpaNames = [
  "Dr. Ratna Puspitasari, M.M.",
  "Nina Kurniasih, S.E., M.M.",
  "Fajar Nugroho, S.E., M.B.A.",
  "Dra. Sri Wahyuni, M.M.",
];

const cohorts = [...new Set(studentRecords.map((record) => record.cohort))].sort();
const baseStudentData: Student[] = studentRecords.map((record, index) => {
  const { nim, name, phone, email, gender, status, cohort, semester: semesterValue } = record;
  const id = index + 1;
  const semester = Number(semesterValue);
  const hasThesis = semester >= 7 && id % 2 === 0;
  const creditsPerSemester = id % 4 === 1 ? 7 : id % 3 === 0 ? 15 : 18;
  const studyProgress = Math.min(144, 18 + (semester - 1) * creditsPerSemester);
  return {
    id,
    name,
    initials: makeInitials(name),
    nim,
    cohort,
    semester,
    gender,
    phone,
    email,
    dpa: dpaNames[index % dpaNames.length],
    graduationStatus: semester > 8 ? "Telat" : "",
    academicStatus: status,
    ...(hasThesis ? {
      thesisTitle: ["Evaluasi Usabilitas Portal Akademik", "Analisis Keamanan Jaringan Kampus", "Pengembangan Dasbor Analitik Pembelajaran", "Perancangan Sistem Antrean Digital"][Math.floor(index / 2) % 4],
      thesisStart: "12 Februari 2026",
      guidanceTotal: 4 + (index % 4),
      lastGuidance: "8 Juni 2026",
    } : {}),
    attendance: 82 + (index % 15),
    sks: studyProgress,
    ipk: `3,${String(18 + (index * 7) % 65).padStart(2, "0")}`,
    color: ["#DDE9FF", "#D8F3EA", "#FDEBCF", "#F2E3FA", "#FFE2DC"][index % 5],
  };
});

const studentData: Student[] = baseStudentData.map((student) => {
  const unfinishedCourses = student.unfinishedCourses ?? (student.academicStatus === "Aktif" && student.id % 6 === 0 ? 1 : 0);
  const eCredits = student.eCredits ?? (student.academicStatus === "Aktif" && student.id % 7 === 0 ? 3 : 0);
  const dCredits = student.dCredits ?? (student.sks >= 24 && student.id % 5 === 0 ? 24 : student.id % 3 === 0 ? 6 : 0);
  const onTrack = unfinishedCourses === 0
    && eCredits === 0
    && dCredits <= 21
    && Number(student.ipk.replace(",", ".")) >= 2;
  const expectedCredits = Math.min(144, student.semester * 16);
  const monitoringReasons = [
    unfinishedCourses > 0 ? `${unfinishedCourses} mata kuliah belum memiliki nilai` : "",
    eCredits > 0 ? `${eCredits} SKS bernilai E` : "",
    dCredits > 21 ? `${dCredits} SKS bernilai D, melewati batas 21 SKS` : "",
    Number(student.ipk.replace(",", ".")) < 2 ? `IPK ${student.ipk}, di bawah 2,00` : "",
    student.sks < expectedCredits ? `${student.sks} SKS, di bawah lintasan minimum simulasi ${expectedCredits} SKS` : "",
  ].filter(Boolean);
  const hasEnoughData = student.academicStatus === "Alumni" || student.id % 19 !== 0;
  const monitoringStatus = !hasEnoughData
    ? "Belum dinilai"
    : monitoringReasons.length
      ? "Berisiko"
      : student.semester === 1
        ? "Aman"
        : "On track";
  const graduationYears = student.academicStatus === "Alumni"
    ? student.graduationYears ?? (student.id === 6 ? 3.9 : student.id === 4 ? 4.2 : 6.5)
    : undefined;
  const remainingSks = Math.max(0, 144 - student.sks);
  const remainingSemesters = Math.max(0, 14 - student.semester);
  const sksReachable = remainingSks <= remainingSemesters * 24;
  const studyYears = student.semester / 2;
  const completedStudyYears = graduationYears ?? studyYears;
  const timelyStatus = student.academicStatus === "Tidak tuntas studi"
    ? "Tidak lulus tepat waktu"
    : student.academicStatus === "Cuti"
      ? "Belum dapat diproyeksikan"
    : student.academicStatus === "Alumni"
    ? graduationYears! <= 4
      ? "Lulus tepat waktu"
      : "Tidak lulus tepat waktu"
    : student.semester <= 8
        ? monitoringStatus === "Aman" || monitoringStatus === "On track"
          ? "Berpotensi lulus tepat waktu"
          : monitoringStatus === "Belum dinilai"
            ? "Belum dapat diproyeksikan"
            : "Berpotensi tidak lulus tepat waktu"
        : "Tidak lulus tepat waktu";
  const completionStatus = student.academicStatus === "Tidak tuntas studi"
    ? "Tidak tuntas studi"
    : student.academicStatus === "Cuti"
      ? "Cuti"
    : student.academicStatus === "Alumni"
    ? completedStudyYears < 7
      ? "Tuntas studi"
      : "Tidak tuntas studi"
    : student.semester >= 14
      ? "Tidak tuntas studi"
    : !sksReachable
      ? "Tidak mungkin tuntas"
      : onTrack
        ? "Berpotensi tuntas"
        : "Berpotensi tidak tuntas";
  // Semakin dekat batas 7 tahun (84 bulan), semakin tinggi tingkat urgensi.
  const remainingMonths = 84 - student.semester * 6;
  const urgency = student.academicStatus === "Alumni"
    ? "neutral"
    : completionStatus === "Tidak mungkin tuntas" || remainingMonths <= 12
      ? "danger"
      : remainingMonths <= 24 || completionStatus === "Berpotensi tidak tuntas"
        ? "warning"
        : "neutral";
  return {
    ...student,
    unfinishedCourses,
    dCredits,
    eCredits,
    onTrack,
    monitoringStatus,
    monitoringReasons,
    graduationYears,
    graduationStatus: timelyStatus === "Tidak lulus tepat waktu" ? "Telat" : "",
    timelyStatus,
    studyDuration: `${student.semester * 6} bulan · ${formatMonths(student.semester * 6)}`,
    completionStatus,
    urgency,
    remainingMonths,
  };
});

const maleProfilePhotos = ["/images/profile-man.png", "/images/profile-man-2.png", "/images/profile-man-3.png", "/images/profile-man-4.png", "/images/profile-man-5.png"];
const femaleProfilePhotos = ["/images/profile-woman.png", "/images/profile-woman-2.png", "/images/profile-woman-3.png", "/images/profile-woman-4.png", "/images/profile-woman-5.png"];
const studentProfilePhotos = Array.from(
  { length: 27 },
  (_, index) => `/images/students/photo-${String(index + 1).padStart(3, "0")}.jpg`,
);

function getStudentPhoto(student: Student) {
  return studentProfilePhotos[(student.id - 1) % studentProfilePhotos.length];
}

function getAlumniPhoto(alumni: Alumni) {
  if (alumni.name === "Winata Vano") return "/images/winata-vano.png";
  const photos = alumni.gender === "Perempuan" ? femaleProfilePhotos : maleProfilePhotos;
  return photos[(alumni.id - 1) % photos.length];
}

function ProfilePhoto({ url, initials, color }: { url: string; initials: string; color: string }) {
  const [failed, setFailed] = useState(false);
  return <div className="profile-photo relative grid place-items-center" style={{ background: color }}>{failed ? <b aria-hidden="true">{initials}</b> : <img src={url} alt="" onError={() => setFailed(true)} />}</div>;
}

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    dashboard: <><rect x="3" y="3" width="7" height="7" rx="1.5" /><rect x="14" y="3" width="7" height="7" rx="1.5" /><rect x="3" y="14" width="7" height="7" rx="1.5" /><rect x="14" y="14" width="7" height="7" rx="1.5" /></>,
    users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
    document: <><path d="M6 2h8l4 4v16H6Z" /><path d="M14 2v5h5M9 12h6M9 16h6" /></>,
    chart: <><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>,
    building: <><path d="M3 21h18M6 21V5l6-3 6 3v16" /><path d="M9 9h.01M15 9h.01M9 13h.01M15 13h.01M9 17h.01M15 17h.01" /></>,
    search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    briefcase: <><rect x="3" y="7" width="18" height="13" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18M10 12v2h4v-2" /></>,
    graduation: <><path d="m2 10 10-5 10 5-10 5Z" /><path d="M6 12v5c3 2 9 2 12 0v-5M22 10v6" /></>,
    money: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M16 12h.01M8 12h.01M12 9v6" /></>,
    phone: <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.2 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.35 1.9.66 2.8a2 2 0 0 1-.45 2.11L8.05 9.9a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.31 1.84.53 2.8.66A2 2 0 0 1 22 16.92Z" />,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    logout: <><path d="M10 17l5-5-5-5M15 12H3M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" /></>,
    arrow: <><path d="M19 12H5M12 19l-7-7 7-7" /></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M16 3v4M8 3v4M3 10h18" /></>,
    map: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    close: <><path d="m6 6 12 12M18 6 6 18" /></>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="logo-wrap">
      <img className={`logo-mark ${light ? "logo-light" : ""}`} src="/images/university-logo-transparent.png" alt="Logo Universitas Rajawali Citra" />
      <div>
        <strong className={light ? "text-white" : ""}>Universitas Rajawali Citra</strong>
        <span className={light ? "text-blue-soft" : ""}>Sistem Monitoring Prodi</span>
      </div>
    </div>
  );
}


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

function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="topbar">
      <div><h1>{title}</h1><p>{subtitle}</p></div>
    </header>
  );
}

function PageNavigation({ items, backLabel, onBack }: { items: { label: string; onClick?: () => void }[]; backLabel: string; onBack: () => void }) {
  return (
    <div className="page-navigation">
      <nav className="breadcrumb flex-wrap" aria-label="Jejak navigasi">
        {items.map((item, index) => <span key={`${item.label}-${index}`}>{index > 0 && <i aria-hidden="true">›</i>}{item.onClick ? <button className="min-h-11" onClick={item.onClick}>{item.label}</button> : <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>}</span>)}
      </nav>
      <button className="back-button min-h-11" onClick={onBack}><Icon name="arrow" size={17} />{backLabel}</button>
    </div>
  );
}

function PlaceholderPage({ title, onNavigate }: { title: string; onNavigate: (page: Page) => void }) {
  return (
    <>
      <Header title={title} subtitle="Modul Sistem Monitoring Program Studi" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Dashboard", onClick: () => onNavigate("home") }, { label: title }]} backLabel="Kembali ke Dashboard" onBack={() => onNavigate("home")} />
        <section className="placeholder-panel panel">
          <span><Icon name="clock" size={32} /></span>
          <h2>{title}</h2>
          <p>Halaman ini sedang dikerjakan</p>
          <button onClick={() => onNavigate("home")}><Icon name="arrow" size={17} />Kembali</button>
        </section>
      </main>
    </>
  );
}

function MetricCard({ icon, label, value, suffix, note, tone }: { icon: IconName; label: string; value: string; suffix?: string; note: string; tone: string }) {
  return (
    <article className="metric-card">
      <div className={`metric-icon ${tone}`}><Icon name={icon} /></div>
      <div className="metric-copy"><span>{label}</span><div><b>{value}</b>{suffix && <small>{suffix}</small>}</div><p>{note}</p></div>
    </article>
  );
}

function Filter({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (value: string) => void }) {
  return <span className="select-wrap"><select aria-label={label} className="filter-select" value={value} onChange={(e) => onChange(e.target.value)}><option value="">{label}</option>{options.map((item) => <option key={item}>{item}</option>)}</select></span>;
}

function usePagination<T>(rows: T[], filterKey: string, size = 15) {
  const [state, setState] = useState({ filterKey, page: 1 });
  const max = Math.max(1, Math.ceil(rows.length / size));
  const page = state.filterKey === filterKey ? Math.min(max, state.page) : 1;
  const start = (page - 1) * size;
  return {
    rows: rows.slice(start, start + size),
    controls: <div className="table-footer"><span aria-live="polite">{rows.length ? `${start + 1}–${Math.min(start + size, rows.length)} dari ${rows.length}` : "Tidak ada hasil"}</span><div><button className="min-h-11 min-w-11" aria-label="Halaman sebelumnya" disabled={page <= 1} onClick={() => setState({ filterKey, page: page - 1 })}>‹</button><span>Halaman {page} / {max}</span><button className="min-h-11 min-w-11" aria-label="Halaman berikutnya" disabled={page >= max} onClick={() => setState({ filterKey, page: page + 1 })}>›</button></div></div>,
  };
}

const alumniCohorts = [...new Set(alumniData.map((a) => a.nim.slice(0, 4)))].sort().reverse();
const alumniPeriods = [...new Set(alumniData.map((a) => a.graduation))].sort((a, b) => parseIdDate(`1 ${b}`).getTime() - parseIdDate(`1 ${a}`).getTime());
const alumniStatuses = ["Bekerja", "S2", "Bekerja dan S2", "Belum ada data pekerjaan maupun S2"];
const alumniStatusLabel = (a: Alumni) => a.status || alumniStatuses[3];

function useAlumniScope() {
  const [cohort, setCohort] = useState("");
  const [period, setPeriod] = useState("");
  return {
    key: `${cohort}/${period}`,
    records: alumniData.filter((a) => (!cohort || a.nim.startsWith(cohort)) && (!period || a.graduation === period)),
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
  const average = (values: number[]) => values.length ? (values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1).replace(".", ",") : "—";
  const studyWait = average(students.map((alumni) => parseNumber(alumni.studyWait)));
  const fieldCounts = Object.entries(workers.reduce<Record<string, number>>((counts, alumni) => ({ ...counts, [alumni.field!]: (counts[alumni.field!] ?? 0) + 1 }), {})).sort((a, b) => b[1] - a[1]);
  const fields = fieldCounts.map(([label, value]) => [label, value, percentOf(value, workers.length)] as const);
  const jobSegments = [
    { label: "Karyawan", value: selected.filter((a) => a.jobType === "Karyawan").length, color: "#245fd1" },
    { label: "Wirausaha", value: selected.filter((a) => a.jobType === "Wirausaha").length, color: "#4db8ba" },
    { label: "Belum ada data pekerjaan", value: total - workers.length, color: "#b8c4d6" },
  ];
  const studySegments = [
    { label: "Menempuh S2", value: students.length, color: "#e9b351" },
    { label: "Belum ada data S2", value: total - students.length, color: "#b8c4d6" },
  ];
  const salaryRanges: [string, number, number][] = [["Di bawah Rp3 juta", 0, 3e6], ["Rp3–<5 juta", 3e6, 5e6], ["Rp5–<7 juta", 5e6, 7e6], ["Rp7–10 juta", 7e6, 1e7 + 1], ["Di atas Rp10 juta", 1e7 + 1, Infinity]];
  const salaries = salaryRanges.map(([label, min, max]) => [label, salaryData.filter((a) => { const value = parseNumber(a.salary); return value >= min && value < max; }).length] as const);
  const topSalary = Math.max(4, ...salaries.map(([, value]) => value));
  return (
    <>
      <Header title="Tracer Study" subtitle="Ringkasan pekerjaan dan studi lanjut alumni" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Dashboard", onClick: () => onNavigate("home") }, { label: "Tracer Study" }]} backLabel="Kembali ke Dashboard" onBack={() => onNavigate("home")} />
        <section className="filter-bar">
          <div className="filter-heading"><span className="filter-icon"><Icon name="calendar" /></span><div><b>Filter data</b><small>Sesuaikan periode data yang ditampilkan</small></div></div>
          <div className="filter-controls">
            {scope.controls}
          </div>
        </section>
        <section className="tracer-metrics">
          <MetricCard icon="users" label="Total alumni terdata" value={`${total}`} note="Responden tracer study" tone="blue-tone" />
          <MetricCard icon="briefcase" label="Sudah bekerja" value={`${workers.length}`} note="Termasuk alumni yang juga S2" tone="cyan-tone" />
          <MetricCard icon="graduation" label="Melanjutkan S2" value={`${students.length}`} note="Termasuk alumni yang juga bekerja" tone="gold-tone" />
          <MetricCard icon="users" label="Belum mengisi tracer" value={`${selected.filter((alumni) => !alumni.status).length}`} note="Alumni yang belum mengisi status tracer" tone="blue-tone" />
          <MetricCard icon="clock" label="Masa tunggu S2" value={studyWait} suffix="bulan" note={`Rata-rata dari ${students.length} alumni yang menempuh S2`} tone="gold-tone" />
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
            <div className="panel-head"><div><h3>Status Studi Lanjut Alumni</h3><p>Alumni yang tercatat menempuh studi lanjut S2. Dasar: {total} alumni terdata.</p></div></div>
            <DonutChart total={total} segments={studySegments} />
          </article>
          <article className="panel salary-panel">
            <div className="panel-head"><div><h3>Sebaran gaji pertama</h3><p>Jumlah alumni pada setiap rentang gaji pertama, hanya dari {salaryData.length} alumni yang mengisi nominal gaji.</p></div><span className="panel-badge">Rupiah per bulan</span></div>
            <div className="horizontal-bars">{salaries.map(([label, value]) => <div className="salary-bar-row" key={label}><span>{label}</span><div className="bar-track"><i className="bar-primary" style={{ width: `${value / topSalary * 100}%` }} /></div><b>{value} alumni</b></div>)}</div>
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
  if (!status) return <span className="status-badge empty">{alumniStatuses[3]}</span>;
  const tone = status === "Bekerja" ? "working" : status === "S2" ? "studying" : "combined";
  return <span className={`status-badge ${tone}`}><i></i>{status}</span>;
}

function AlumniList({ onSelect, onNavigate }: { onSelect: (a: Alumni) => void; onNavigate: (page: Page) => void }) {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const scope = useAlumniScope();
  const filtered = scope.records.filter((a) => (!status || alumniStatusLabel(a) === status) && `${a.name} ${a.nim}`.toLowerCase().includes(search.trim().toLowerCase()))
    .sort((a, b) => Number(Boolean(a.status)) - Number(Boolean(b.status)) || Math.max(parseNumber(b.jobWait), parseNumber(b.studyWait)) - Math.max(parseNumber(a.jobWait), parseNumber(a.studyWait)) || a.name.localeCompare(b.name));
  const paged = usePagination(filtered, `${scope.key}/${status}/${search}`);
  return (
    <>
      <Header title="Daftar Alumni" subtitle="Telusuri informasi tracer study alumni Program Studi Teknologi Informasi" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Tracer Study", onClick: () => onNavigate("tracer") }, { label: "Daftar Alumni" }]} backLabel="Kembali ke Ringkasan" onBack={() => onNavigate("tracer")} />
        <section className="filter-bar">
          <div className="filter-heading"><span className="filter-icon"><Icon name="calendar" /></span><div><b>Filter data</b><small>Sesuaikan angkatan, periode lulus, dan status alumni</small></div></div>
          <div className="filter-controls">
            {scope.controls}
            <Filter label="Semua status" value={status} options={alumniStatuses} onChange={setStatus} />
            <div className="search-box"><Icon name="search" size={18} /><input aria-label="Cari alumni dengan nama atau NIM" placeholder="Cari nama atau NIM..." value={search} onChange={(event) => setSearch(event.target.value)} />{search && <button aria-label="Hapus pencarian" onClick={() => setSearch("")}><Icon name="close" size={16} /></button>}</div>
          </div>
        </section>
        <section className="panel table-panel">
          <div className="table-toolbar">
            <div><h2>Data alumni</h2><p>Menampilkan {filtered.length} dari {alumniData.length} alumni berdasarkan filter yang dipilih.</p></div>
          </div>
          <div className="table-scroll">
            <table>
              <thead><tr><th>Nama alumni</th><th>NIM</th><th>Periode wisuda</th><th>Status saat ini</th><th></th></tr></thead>
              <tbody>
                {paged.rows.map((alumni) => <tr key={alumni.id}>
                  <td><div className="person-cell"><span style={{ background: alumni.color }}>{alumni.initials}</span><div><b>{alumni.name}</b></div></div></td>
                  <td className="mono">{alumni.nim}</td><td>{alumni.graduation}</td><td><StatusBadge status={alumni.status} /></td><td><button className="row-button min-h-11 min-w-11" onClick={() => onSelect(alumni)} aria-label={`Lihat profil ${alumni.name}`}><Icon name="chevron" size={18} /></button></td>
                </tr>)}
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
                <DetailItem icon="money" label="Gaji pertama" value={alumni.salary!} />
                <DetailItem icon="clock" label="Masa tunggu kerja" value={alumni.jobWait!} />
              </div> : <div className="no-data"><span><Icon name="briefcase" size={25} /></span><b>Belum ada data pekerjaan</b><p>Belum dapat disimpulkan apakah alumni belum bekerja atau belum mengisi tracer study.</p></div>}
          </section>
          <section className={`panel detail-panel ${!hasStudy ? "empty-panel" : ""}`}>
            <div className="panel-head detail-head"><div className="section-icon gold-tone"><Icon name="graduation" /></div><div><h3>Informasi studi lanjut</h3><p>Riwayat pendidikan magister alumni</p></div></div>
            {hasStudy ? <div className="details-grid study-details">
                <DetailItem icon="building" label="Universitas tujuan" value={alumni.university!} />
                <DetailItem icon="graduation" label="Program studi S2" value={alumni.program!} />
                <DetailItem icon="clock" label="Masa tunggu S2" value={alumni.studyWait!} />
              </div> : <div className="no-data"><span><Icon name="graduation" size={25} /></span><b>Belum ada data studi lanjut</b><p>Belum dapat disimpulkan apakah alumni tidak melanjutkan S2 atau belum mengisi tracer study.</p></div>}
          </section>
        </div>
        <section className="insight-callout"><div className="bulb">i</div><div><b>Informasi monitoring</b><p>Respons tracer pada profil ini adalah contoh simulasi, bukan data alumni terkini.</p></div></section>
      </main>
    </>
  );
}

function Workplaces({ onNavigate, onSelect }: { onNavigate: (page: Page) => void; onSelect: (alumni: Alumni) => void }) {
  const [search, setSearch] = useState("");
  const [field, setField] = useState("");
  const [expanded, setExpanded] = useState("");
  const scope = useAlumniScope();
  const records = scope.records.filter((a) => a.company && (!field || field === a.field) && `${a.company} ${a.name} ${a.nim}`.toLowerCase().includes(search.trim().toLowerCase()));
  const filtered = groupWorkplaces(records).sort((a, b) => b.alumni.length - a.alumni.length || a.name.localeCompare(b.name));
  const paged = usePagination(filtered, `${scope.key}/${field}/${search}`, 10);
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
        <section className="filter-bar">
          <div className="filter-heading"><span className="filter-icon"><Icon name="calendar" /></span><div><b>Filter data</b><small>Sesuaikan angkatan, periode lulus, dan bidang kerja</small></div></div>
          <div className="filter-controls">
            {scope.controls}
            <Filter label="Semua bidang kerja" value={field} options={[...new Set(alumniData.flatMap((a) => a.field ? [a.field] : []))].sort()} onChange={setField} />
            <div className="search-box"><Icon name="search" size={18} /><input aria-label="Cari institusi, nama alumni, atau NIM" placeholder="Cari institusi atau alumni..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
          </div>
        </section>
        <section className="panel table-panel">
          <div className="table-toolbar"><div><h2>Tempat kerja dengan alumni terbanyak</h2><p>Diurutkan dari jumlah alumni terbanyak untuk melihat konsentrasi penyerapan dan peluang relasi institusi.</p></div></div>
          <div className="table-scroll"><table><thead><tr><th>Institusi</th><th>Bidang kerja</th><th>Jumlah alumni</th></tr></thead><tbody>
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
  return <><tr><td><button className="min-h-11 text-left font-semibold text-blue-800" aria-expanded={open} onClick={onToggle}>{open ? "▾" : "▸"} {w.name}</button></td><td>{w.fields.join(", ")}</td><td>{w.alumni.length}</td></tr>
    {open && <tr><td colSpan={3}><ul className="grid gap-2">{w.alumni.map((a) => <li key={a.id}><button className="min-h-11 text-left text-blue-800" onClick={() => onSelect(a)}><strong>{a.name}</strong> · {a.nim} · {a.role} · Angkatan {a.nim.slice(0, 4)} →</button></li>)}</ul></td></tr>}</>;
}

function StudentIdentity({ student }: { student: Student }) {
  return (
    <div className="person-cell">
      <span style={{ background: student.color }}>{student.initials}</span>
      <div><b>{student.name}</b><small>{student.email}</small></div>
    </div>
  );
}

const timelyCategories = ["Lulus tepat waktu", "Tidak lulus tepat waktu", "Berpotensi lulus tepat waktu", "Berpotensi tidak lulus tepat waktu", "Belum dinilai"] as const;
const timelyOrder = ["Lulus tepat waktu", "Tidak lulus tepat waktu", "Berpotensi lulus tepat waktu", "Berpotensi tidak lulus tepat waktu", "Belum dinilai"];
const timelyStatusLabel = (student: Student) => student.timelyStatus === "Belum dapat diproyeksikan" || !student.timelyStatus ? "Belum dinilai" : student.timelyStatus;
const thesisLabel = (s: Student) => s.thesisTitle ? "Sudah memiliki judul" : "Belum memiliki judul";
const completionCategories = ["Berpotensi tuntas", "Berpotensi tidak tuntas", "Tidak mungkin tuntas", "Tuntas studi", "Tidak tuntas studi", "Cuti"] as const;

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
        <section className="completion-criteria academic-criteria">
          <div><b>IPK</b><span><strong>Nilai IPK</strong><small>Semua mahasiswa harus memiliki IPK minimal 2,00.</small></span></div>
          <div><b>—</b><span><strong>Tanpa nilai</strong><small>Mahasiswa tidak boleh memiliki nilai kosong.</small></span></div>
          <div><b>D</b><span><strong>Nilai D</strong><small>Nilai D maksimal 21 SKS.</small></span></div>
          <div><b>IPK</b><span><strong>IPK</strong><small>IPK minimal 2,00.</small></span></div>
        </section>
        <div className="section-title-row"><div><h2>Yang perlu segera diketahui</h2><p>{cohort ? `Angkatan ${cohort}` : "Seluruh mahasiswa aktif"} · ringkasan tidak berubah saat daftar difilter berdasarkan status.</p></div></div>
        <section className="potential-metrics">
          <MetricCard icon="graduation" label="Lulus tepat waktu" value={`${scopedStudents.filter((s) => s.timelyStatus === "Lulus tepat waktu").length}`} note="Mahasiswa yang lulus dalam 48 bulan" tone="cyan-tone" />
          <MetricCard icon="clock" label="Tidak tepat waktu" value={`${scopedStudents.filter((s) => s.timelyStatus === "Tidak lulus tepat waktu").length}`} note="Mahasiswa yang lulus melewati 48 bulan" tone="gold-tone" />
          <MetricCard icon="chart" label="Potensi lulus tepat waktu" value={`${scopedStudents.filter((s) => s.timelyStatus === "Berpotensi lulus tepat waktu").length}`} note="Potensi menyelesaikan studi tepat waktu" tone="blue-tone" />
          <MetricCard icon="document" label="Potensi tidak lulus tepat waktu" value={`${scopedStudents.filter((s) => s.timelyStatus === "Berpotensi tidak lulus tepat waktu").length}`} note="Potensi menyelesaikan studi melewati batas" tone="gold-tone" />
        </section>
        <section className="panel table-panel student-table-panel">
          <div className="table-toolbar"><div><h2>Daftar mahasiswa</h2><p>Semester lebih tinggi didahulukan, lalu NIM.</p></div><div className="search-box"><Icon name="search" size={18} /><input aria-label="Cari mahasiswa dengan nama atau NIM" placeholder="Cari nama atau NIM..." value={search} onChange={(event) => setSearch(event.target.value)} /></div></div>
          <div className="table-scroll"><table><thead><tr><th>Nama mahasiswa</th><th>NIM</th><th>Semester</th><th>Status</th><th>Skripsi</th><th></th></tr></thead>
            <tbody>{paged.rows.map((student) => {
              const status = timelyStatusLabel(student);
              const tone = status === "Lulus tepat waktu" || status === "Berpotensi lulus tepat waktu" ? "done" : status === "Belum dinilai" ? "pending" : "failed";
              return <tr key={student.id}><td><StudentIdentity student={student} /></td><td className="mono">{student.nim}</td><td>Semester {student.semester}</td><td><span className={`completion-badge ${tone}`}>{status}</span></td><td>{thesisLabel(student)}</td><td><button className="row-button min-h-11 min-w-11" aria-label={`Lihat profil ${student.name}`} onClick={() => onSelect(student, "potential")}><Icon name="chevron" size={18} /></button></td></tr>;
            })}</tbody>
          </table></div>
          {paged.controls}
        </section>
      </main>
    </>
  );
}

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

function StudentProfile({ student, origin, onNavigate }: { student: Student; origin: "potential" | "completion"; onNavigate: (page: Page) => void }) {
  const originLabel = origin === "potential" ? "Kelulusan Tepat Waktu" : "Ketuntasan Studi";
  const showThesis = student.semester >= 7 || student.sks >= 110;
  const thesis = getThesisInfo(student);
  const monitoring = origin === "potential" ? student.timelyStatus : student.completionStatus;
  const tone = origin === "potential"
    ? monitoring?.startsWith("Lulus") || monitoring?.startsWith("Berpotensi lulus") ? "done" : "pending"
    : monitoring?.includes("tidak") || monitoring?.startsWith("Tidak") ? "failed" : monitoring?.startsWith("Belum") ? "pending" : "done";
  return (
    <>
      <Header title="Profil Mahasiswa" subtitle="Informasi akademik dan progres studi mahasiswa" />
      <main className="page-content">
        <PageNavigation items={[{ label: "Dashboard", onClick: () => onNavigate("home") }, { label: originLabel, onClick: () => onNavigate(origin) }, { label: student.name }]} backLabel={`Kembali ke ${originLabel}`} onBack={() => onNavigate(origin)} />
        <section className="profile-hero panel student-profile-hero">
          <ProfilePhoto key={student.id} url={getStudentPhoto(student)} initials={student.initials} color={student.color} />
          <div className="profile-main min-w-0"><div className="profile-title flex-wrap"><h2>{student.name}</h2></div><p>NIM {student.nim} · {student.academicStatus}</p><div className="contact-row flex-wrap break-all"><span><Icon name="phone" size={16} />{student.phone}</span><span><Icon name="mail" size={16} />{student.email}</span></div></div>
          <div className="student-profile-actions"><span className={`completion-badge ${tone}`}>{monitoring}</span></div>
        </section>
        {origin === "completion" && <CompletionProfileDetails student={student} />}
        {origin === "potential" && <section className="student-profile-layout">
          <div className="student-profile-left">
            <article className="panel student-basic-card">
              <div className="panel-head detail-head"><div className="section-icon blue-tone"><Icon name="users" /></div><div><h3>Informasi Mahasiswa</h3></div></div>
              <div className="basic-info-list">
                <div><small>Jenis kelamin</small><b>{student.gender}</b></div>
                <div><small>Angkatan</small><b>{student.cohort}</b></div>
                <div><small>Semester</small><b>{student.semester}</b></div>
                <div><small>Dosen DPA</small><b>{student.dpa}</b></div>
                <div><small>Total SKS</small><b>{student.sks} SKS</b></div>
                <div><small>IPK</small><b>{student.ipk}</b></div>
                <div><small>{student.academicStatus === "Alumni" ? "Masa studi saat lulus" : "Masa studi saat ini"}</small><b>{student.studyDuration}</b></div>
                <div><small>Status monitoring akademik</small><b>{student.monitoringStatus}</b></div>
              </div>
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

const transcriptSubjects = ["Dasar Pemrograman", "Matematika Diskrit", "Sistem Operasi", "Basis Data", "Jaringan Komputer", "Rekayasa Perangkat Lunak", "Keamanan Informasi", "Analisis Data", "Pemrograman Web", "Interaksi Manusia dan Komputer", "Sistem Terdistribusi", "Manajemen Proyek TI"];

function TranscriptTable({ student, compact = false }: { student: Student; compact?: boolean }) {
  const [semester, setSemester] = useState("");
  const earned = Array.from({ length: Math.ceil(student.sks / 3) }, (_, i) => ({
    credits: Math.min(3, student.sks - i * 3),
    grade: i < (student.dCredits ?? 0) / 3 ? "D" : ["A", "A-", "B+"][i % 3],
  }));
  const unearned = [
    ...Array.from({ length: (student.eCredits ?? 0) / 3 }, () => ({ credits: 3, grade: "E" })),
    ...Array.from({ length: student.unfinishedCourses ?? 0 }, () => ({ credits: 3, grade: "Belum ada" })),
  ];
  const courses = [...earned, ...unearned].map((course, i, all) => ({
    ...course, code: `TI${101 + i}`,
    name: `${transcriptSubjects[i % transcriptSubjects.length]} ${["", "II", "III", "IV", "V"][Math.floor(i / transcriptSubjects.length)] ?? ""}`.trim(),
    term: `Semester ${1 + Math.floor(i * Math.min(student.semester, 8) / all.length)}`,
  }));
  const paged = usePagination(courses.filter((c) => !semester || c.term === semester), semester, 10);
  return <section className={`panel table-panel transcript-table ${compact ? "profile-transcript" : ""}`}><div className="table-toolbar"><div><h2>Transkrip nilai</h2><p>{courses.length} mata kuliah · {student.sks} SKS tercatat. Nilai E dan nilai kosong tidak dihitung sebagai SKS tercatat.</p></div><Filter label="Semua semester" value={semester} options={[...new Set(courses.map((c) => c.term))]} onChange={setSemester} /></div><div className="table-scroll"><table><thead><tr><th>Kode</th><th>Mata kuliah</th>{!compact && <th>Semester</th>}<th>SKS</th><th>Nilai</th></tr></thead><tbody>{paged.rows.map((c) => <tr key={c.code}><td className="mono">{c.code}</td><td><b>{c.name}</b></td>{!compact && <td>{c.term}</td>}<td>{c.credits}</td><td><span className="grade-badge">{c.grade}</span></td></tr>)}</tbody></table></div>{paged.controls}</section>;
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

function GuidanceTable({ student }: { student: Student }) {
  const dates = getThesisInfo(student)?.dates ?? [];
  const progress = ["Topik disepakati", "Revisi rumusan masalah", "Tinjauan pustaka diperiksa", "Metode penelitian disepakati", "Pengumpulan data ditinjau", "Analisis awal dibahas", "Draf hasil direvisi"];
  return <div className="table-scroll"><table><caption className="text-left text-sm">Contoh catatan bimbingan (simulasi)</caption><thead><tr><th>Tanggal</th><th>Pembimbing</th><th>Progres bimbingan</th></tr></thead><tbody>{dates.map((date, i) => {
    const session = dates.length - i - 1;
    const supervisor = session % 2;
    return <tr key={`${date}/${i}`}><td>{date}</td><td>Pembimbing {supervisor + 1} · {dpaNames[(student.id + supervisor) % dpaNames.length]}</td><td>{progress[session % progress.length]}</td></tr>;
  })}</tbody></table>{dates.length === 0 && <p className="p-4">Belum ada riwayat bimbingan.</p>}</div>;
}

function GuidancePage({ student, onNavigate }: { student: Student; onNavigate: (page: Page) => void }) {
  const thesis = getThesisInfo(student);
  const dates = thesis?.dates ?? [];
  const total = dates.length;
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

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [selectedAlumni, setSelectedAlumni] = useState<Alumni>(alumniData[0]);
  const [selectedStudent, setSelectedStudent] = useState<Student>(studentData[0]);
  const [studentOrigin, setStudentOrigin] = useState<"potential" | "completion">("potential");
  const [alumniOrigin, setAlumniOrigin] = useState<"alumni" | "workplaces">("alumni");

  const selectAlumni = (alumni: Alumni) => {
    setSelectedAlumni(alumni);
    setAlumniOrigin(page === "workplaces" ? "workplaces" : "alumni");
    setPage("profile");
  };
  const selectStudent = (student: Student, origin: "potential" | "completion") => {
    setSelectedStudent(student);
    setStudentOrigin(origin);
    setPage("studentProfile");
  };
  return (
    <div className="app-shell">
      <Sidebar page={page} studentOrigin={studentOrigin} onNavigate={setPage} />
      <div className="main-shell">
        {page === "home" && <HomeDashboard onNavigate={setPage} />}
        <div hidden={page !== "tracer"}><Dashboard onNavigate={setPage} /></div>
        <div hidden={page !== "alumni"}><AlumniList onSelect={selectAlumni} onNavigate={setPage} /></div>
        {page === "profile" && <AlumniProfile alumni={selectedAlumni} origin={alumniOrigin} onNavigate={setPage} />}
        <div hidden={page !== "workplaces"}><Workplaces onNavigate={setPage} onSelect={selectAlumni} /></div>
        <div hidden={page !== "potential"}><PotentialSummary onNavigate={setPage} onSelect={selectStudent} /></div>
        <div hidden={page !== "completion"}><CompletionSummary onNavigate={setPage} onSelect={selectStudent} /></div>
        {page === "studentProfile" && <StudentProfile student={selectedStudent} origin={studentOrigin} onNavigate={setPage} />}
        {page === "transcript" && <TranscriptPage student={selectedStudent} onNavigate={setPage} />}
        {page === "attendance" && <AttendancePage student={selectedStudent} onNavigate={setPage} />}
        {page === "guidance" && <GuidancePage student={selectedStudent} onNavigate={setPage} />}
      </div>
    </div>
  );
}
