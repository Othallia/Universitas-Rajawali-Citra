import { useState } from "react";
import {
  type Alumni,
  type Page,
  type Student,
  alumniData,
  studentData,
} from "./shared";
import { HomeDashboard } from "./pages/dashboard/HomeDashboard";
import { Sidebar } from "./pages/dashboard/Sidebar";
import { PotentialSummary } from "./pages/kp01/KelulusanTepatWaktu";
import {
  AlumniList,
  AlumniProfile,
  Dashboard,
  Workplaces,
} from "./pages/kp02/TracerStudy";
import { CompletionSummary } from "./pages/kp03/KetuntasanStudi";
import {
  AttendancePage,
  GuidancePage,
  StudentProfile,
  TranscriptPage,
} from "./pages/shared/StudentPages";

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
        {page === "home" && <div className="home-route"><HomeDashboard onNavigate={setPage} /></div>}
        <div className="kp02-route" hidden={page !== "tracer"}><Dashboard onNavigate={setPage} /></div>
        <div className="kp02-route" hidden={page !== "alumni"}><AlumniList onSelect={selectAlumni} onNavigate={setPage} /></div>
        {page === "profile" && <div className="kp02-route"><AlumniProfile alumni={selectedAlumni} origin={alumniOrigin} onNavigate={setPage} /></div>}
        <div className="kp02-route" hidden={page !== "workplaces"}><Workplaces onNavigate={setPage} onSelect={selectAlumni} /></div>
        <div className="kp01-route" hidden={page !== "potential"}><PotentialSummary onNavigate={setPage} onSelect={selectStudent} /></div>
        <div className="kp03-route" hidden={page !== "completion"}><CompletionSummary onNavigate={setPage} onSelect={selectStudent} /></div>
        {page === "studentProfile" && <div className="student-route"><StudentProfile student={selectedStudent} origin={studentOrigin} onNavigate={setPage} /></div>}
        {page === "transcript" && <div className="student-route"><TranscriptPage student={selectedStudent} onNavigate={setPage} /></div>}
        {page === "attendance" && <div className="student-route"><AttendancePage student={selectedStudent} onNavigate={setPage} /></div>}
        {page === "guidance" && <div className="student-route"><GuidancePage student={selectedStudent} onNavigate={setPage} /></div>}
      </div>
    </div>
  );
}
