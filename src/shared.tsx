import { ReactNode, useState } from "react";
import { alumniRecords } from "./alumniRecords";
import { rawStudentRecords, studentRecords, type StudentRecord } from "./studentRecords";

export type Page = "home" | "tracer" | "alumni" | "profile" | "workplaces" | "potential" | "completion" | "studentProfile" | "transcript" | "attendance" | "guidance";
export type IconName =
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

export type Alumni = {
  id: number;
  name: string;
  initials: string;
  nim: string;
  gender: "Laki-laki" | "Perempuan";
  graduation: string;
  status: "Bekerja" | "Study S2" | "Bekerja dan Study S2" | "Belum bekerja dan belum Study S2" | "";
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

export type Student = {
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

export function parseIdDate(value: string) {
  const [day, month, year] = value.split(" ");
  return new Date(Number(year), monthNames.indexOf(month), Number(day));
}

function formatIdDate(date: Date) {
  return `${date.getDate()} ${monthNames[date.getMonth()]} ${date.getFullYear()}`;
}

export function formatMonths(totalMonths: number) {
  if (totalMonths <= 0) return "Batas tercapai";
  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  return [years ? `${years} tahun` : "", months ? `${months} bulan` : ""].filter(Boolean).join(" ");
}

export function getThesisInfo(student: Student) {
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

export function percentOf(value: number, total: number) {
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
    status: "Bekerja dan Study S2",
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
    status: "Study S2",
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
    status: "Bekerja dan Study S2",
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
    status: "Study S2",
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
    status: "Bekerja dan Study S2",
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
const workplaces = [
  { name: "PT Bank Nusantara Digital", location: "Jakarta", field: "Perbankan" },
  { name: "PT Telkom Indonesia", location: "Bandung", field: "Telekomunikasi" },
  { name: "Gojek Tokopedia (GoTo)", location: "Jakarta", field: "Teknologi Informasi" },
  { name: "PT Bank Rakyat Indonesia", location: "Jakarta", field: "Perbankan" },
  { name: "PT Astra International", location: "Jakarta", field: "Industri Kreatif" },
  { name: "PT Wijaya Karya", location: "Jakarta", field: "Konstruksi" },
  { name: "PT Indofood CBP Sukses Makmur", location: "Jakarta", field: "Manufaktur" },
  { name: "PT Garuda Indonesia", location: "Jakarta", field: "Transportasi" },
];
export const alumniData: Alumni[] = alumniRecords.map((record, index) => {
  const isEntrepreneur = record.status === "Wirausaha";
  const isStudy = record.status === "Studi lanjut";
  const isStudyAndWorking = isStudy && index % 3 === 0;
  const isWorker = record.status === "Bekerja" || isEntrepreneur || isStudyAndWorking;
  const salarySamples = [4200000, 4800000, 5200000, 5500000, 6200000, 6800000, 7200000, 8500000, 11000000];
  const cohort = Number(record.cohort);
  const graduationYear = Math.min(cohort + 4 + Math.floor((index % 12) / 4), 2026);
  const graduationPeriods = ["Januari", "Juni", "Oktober"];
  const graduationPeriod = graduationPeriods[index % graduationPeriods.length];
  const industry = industries[index % industries.length];
  return {
    id: index + 1,
    name: record.name,
    initials: makeInitials(record.name),
    nim: record.nim,
    gender: record.gender,
    graduation: `${graduationPeriod} ${graduationYear}`,
    status: isStudy
      ? isWorker ? "Bekerja dan Study S2" : "Study S2"
      : isWorker ? "Bekerja" : record.status === "Belum bekerja" ? "Belum bekerja dan belum Study S2" : "",
    phone: record.phone,
    email: record.email,
    color: ["#DDE9FF", "#D8F3EA", "#FDEBCF", "#F2E3FA", "#FFE2DC"][index % 5],
    ...(isWorker ? {
      company: isEntrepreneur ? "Usaha Mandiri" : workplaces[(index * 5) % workplaces.length].name,
      field: isEntrepreneur ? "Wirausaha" : workplaces[(index * 5) % workplaces.length].field,
      scope: isEntrepreneur ? "Lokal" : "Nasional",
      role: isEntrepreneur ? "Pemilik Usaha" : "Profesional",
      jobType: isEntrepreneur ? "Wirausaha" : "Karyawan",
      salary: `Rp ${salarySamples[index % salarySamples.length]}`,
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
  "PT Telkom Indonesia": "Bandung",
  "Gojek Tokopedia (GoTo)": "Jakarta",
  "PT Bank Rakyat Indonesia": "Jakarta",
  "PT Astra International": "Jakarta",
  "PT Wijaya Karya": "Jakarta",
  "PT Indofood CBP Sukses Makmur": "Jakarta",
  "PT Garuda Indonesia": "Jakarta",
  "Usaha Mandiri": "Indonesia",
};

export const groupWorkplaces = (records: Alumni[]) => Object.values(records.reduce<Record<string, { name: string; location: string; fields: string[]; alumni: Alumni[] }>>((groups, alumni) => {
  if (!alumni.company) return groups;
  const group = groups[alumni.company] ?? { name: alumni.company, location: workplaceLocations[alumni.company] ?? "Indonesia", fields: [], alumni: [] };
  if (alumni.field && !group.fields.includes(alumni.field)) group.fields.push(alumni.field);
  group.alumni.push(alumni);
  groups[alumni.company] = group;
  return groups;
}, {})).sort((a, b) => b.alumni.length - a.alumni.length);

export function parseNumber(value?: string) {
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

export const dpaNames = [
  "Dr. Ratna Puspitasari, M.M.",
  "Nina Kurniasih, S.E., M.M.",
  "Fajar Nugroho, S.E., M.B.A.",
  "Dra. Sri Wahyuni, M.M.",
];

export const cohorts = [...new Set(studentRecords.map((record) => record.cohort))].sort();
export const kp01Cohorts = [...new Set(rawStudentRecords.map((record) => record.cohort))].sort();
const createBaseStudentData = (records: StudentRecord[]): Student[] => records.map((record, index): Student => {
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

const baseStudentData = createBaseStudentData(studentRecords);
const kp01BaseStudentData = createBaseStudentData(rawStudentRecords);

const deriveStudentData = (
  baseData: Student[],
  shouldRequireThesis: (student: Student) => boolean = () => true,
  isTimelyGraduateCandidate: (student: Student, onTrack: boolean, hasEnoughData: boolean) => boolean = () => false,
): Student[] => baseData.map((student): Student => {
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
    student.sks < expectedCredits && !(student.cohort === "2023" && student.thesisTitle && onTrack) ? `${student.sks} SKS, di bawah lintasan minimum simulasi ${expectedCredits} SKS` : "",
    shouldRequireThesis(student) && !student.thesisTitle ? "Belum memiliki judul tugas akhir" : "",
  ].filter(Boolean);
  const hasEnoughData = student.academicStatus === "Alumni" || student.id % 19 !== 0;
  const monitoringStatus = !hasEnoughData
    ? student.semester === 7
      ? student.thesisTitle
        ? "On track"
        : "Berisiko"
      : "Belum dinilai"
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
  const timelyStatus = student.academicStatus === "Alumni"
    ? graduationYears! <= 4
      ? "Lulus tepat waktu"
      : "Tidak lulus tepat waktu"
    : student.semester <= 5
      ? "Belum dapat diproyeksikan"
      : isTimelyGraduateCandidate(student, onTrack, hasEnoughData)
        ? "Lulus tepat waktu"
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

export const studentData = deriveStudentData(baseStudentData);
export const kp01StudentData = deriveStudentData(
  kp01BaseStudentData,
  (student) => student.semester >= 7 || student.sks >= 110,
  (student, onTrack, hasEnoughData) => student.cohort === "2022"
    && student.academicStatus === "Aktif"
    && student.sks >= 144
    && Boolean(student.thesisTitle)
    && onTrack
    && hasEnoughData,
);

const genderProfileSilhouettes = {
  "Laki-laki": "/images/male-student.png",
  Perempuan: "/images/female-student.png",
} as const;

export function getStudentPhoto(student: Student) {
  return genderProfileSilhouettes[student.gender];
}

export function getAlumniPhoto(alumni: Alumni) {
  return genderProfileSilhouettes[alumni.gender];
}



export function ProfilePhoto({ url, initials, color }: { url: string; initials: string; color: string }) {
  const [failed, setFailed] = useState(false);
  return <div className="profile-photo relative grid place-items-center" style={{ background: color }}>{failed ? <b aria-hidden="true">{initials}</b> : <img src={url} alt="" onError={() => setFailed(true)} />}</div>;
}

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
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

export function Logo({ light = false }: { light?: boolean }) {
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

export function Header({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <header className="topbar">
      <div><h1>{title}</h1><p>{subtitle}</p></div>
    </header>
  );
}

export function PageNavigation({ items, backLabel, onBack }: { items: { label: string; onClick?: () => void }[]; backLabel: string; onBack: () => void }) {
  return (
    <div className="page-navigation">
      <nav className="breadcrumb flex-wrap" aria-label="Jejak navigasi">
        {items.map((item, index) => <span key={`${item.label}-${index}`}>{index > 0 && <i aria-hidden="true">›</i>}{item.onClick ? <button className="min-h-11" onClick={item.onClick}>{item.label}</button> : <span aria-current={index === items.length - 1 ? "page" : undefined}>{item.label}</span>}</span>)}
      </nav>
      <button className="back-button min-h-11" onClick={onBack}><Icon name="arrow" size={17} />{backLabel}</button>
    </div>
  );
}

export function MetricCard({ icon, label, value, suffix, note, tone }: { icon: IconName; label: string; value: string; suffix?: string; note: string; tone: string }) {
  return (
    <article className="metric-card">
      <div className={`metric-icon ${tone}`}><Icon name={icon} /></div>
      <div className="metric-copy"><span>{label}</span><div><b>{value}</b>{suffix && <small>{suffix}</small>}</div><p>{note}</p></div>
    </article>
  );
}

export function Filter({ label, value, options, onChange }: { label: string; value: string; options: readonly string[]; onChange: (value: string) => void }) {
  return <span className="select-wrap"><select aria-label={label} className="filter-select" value={value} onChange={(e) => onChange(e.target.value)}><option value="">{label}</option>{options.map((item) => <option key={item}>{item}</option>)}</select></span>;
}

export function usePagination<T>(rows: T[], filterKey: string, size = 15) {
  const [state, setState] = useState({ filterKey, page: 1 });
  const max = Math.max(1, Math.ceil(rows.length / size));
  const page = state.filterKey === filterKey ? Math.min(max, state.page) : 1;
  const start = (page - 1) * size;
  const pageWindowSize = 4;
  const firstVisiblePage = Math.min(
    Math.max(1, page - 1),
    Math.max(1, max - pageWindowSize + 1),
  );
  const visiblePages = Math.min(pageWindowSize, max - firstVisiblePage + 1);
  return {
    rows: rows.slice(start, start + size),
    controls: (
      <div className="table-footer">
        <span className="pagination-range" aria-live="polite">
          {rows.length ? `${start + 1}–${Math.min(start + size, rows.length)} dari ${rows.length}` : "Tidak ada hasil"}
        </span>
        <div className="pagination-controls">
          <button
            type="button"
            className="pagination-arrow"
            aria-label="Halaman sebelumnya"
            disabled={page <= 1}
            onClick={() => setState({ filterKey, page: page - 1 })}
          >
            ‹
          </button>
          {Array.from({ length: visiblePages }, (_, index) => {
            const pageNumber = firstVisiblePage + index;
            return (
              <button
                type="button"
                key={pageNumber}
                className={`pagination-number ${pageNumber === page ? "current" : ""}`}
                aria-label={`Halaman ${pageNumber}`}
                aria-current={pageNumber === page ? "page" : undefined}
                onClick={() => setState({ filterKey, page: pageNumber })}
              >
                {pageNumber}
              </button>
            );
          })}
          <button
            type="button"
            className="pagination-arrow"
            aria-label="Halaman berikutnya"
            disabled={page >= max}
            onClick={() => setState({ filterKey, page: page + 1 })}
          >
            ›
          </button>
        </div>
      </div>
    ),
  };
}

const transcriptSubjects = ["Dasar Pemrograman", "Matematika Diskrit", "Sistem Operasi", "Basis Data", "Jaringan Komputer", "Rekayasa Perangkat Lunak", "Keamanan Informasi", "Analisis Data", "Pemrograman Web", "Interaksi Manusia dan Komputer", "Sistem Terdistribusi", "Manajemen Proyek TI"];


export function StudentIdentity({ student, showEmail = true }: { student: Student; showEmail?: boolean }) {
  return (
    <div className="person-cell">
      <span style={{ background: student.color }}>{student.initials}</span>
      <div><b>{student.name}</b>{showEmail && <small>{student.email}</small>}</div>
    </div>
  );
}

export function TranscriptTable({ student, compact = false }: { student: Student; compact?: boolean }) {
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

export function GuidanceTable({ student, compact = false }: { student: Student; compact?: boolean }) {
  const dates = getThesisInfo(student)?.dates ?? [];
  const progress = ["Topik disepakati", "Revisi rumusan masalah", "Tinjauan pustaka diperiksa", "Metode penelitian disepakati", "Pengumpulan data ditinjau", "Analisis awal dibahas", "Draf hasil direvisi"];
  const rows = dates.map((date, index) => {
    const session = dates.length - index - 1;
    return {
      date,
      supervisor: student.dpa,
      note: progress[session % progress.length],
    };
  });

  if (!rows.length) {
    return <p className="figma-guidance-empty">Belum ada data bimbingan.</p>;
  }

  if (compact) {
    return (
      <div className="figma-guidance-rows">
        {rows.map((row, index) => (
          <div className="figma-guidance-row" key={`${row.date}/${index}`}>
            <span>{row.date}</span>
            <span>{row.supervisor}</span>
            <span>{row.note}</span>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="table-scroll">
      <table>
        <thead>
          <tr><th>Tanggal</th><th>Dosen Pembimbing</th><th>Catatan Progres</th></tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={`${row.date}/${index}`}>
              <td>{row.date}</td>
              <td>{row.supervisor}</td>
              <td>{row.note}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function thesisLabel(student: Student) {
  return student.thesisTitle ? "Sudah memiliki judul" : "Belum memiliki judul";
}
