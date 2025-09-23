import type { Student } from "../utils/types";
import StudentForm from "../components/StudentForm";
import StudentList from "../components/StudentList";
import Toolbar from "../components/Toolbar";
import { useState } from "react";

const StudentManagement = () => {
  const [students, setStudents] = useState<Student[]>([
    { id: "SV001", name: "Nguyễn Văn A", age: 20, gender: "Nam" },
    { id: "SV002", name: "Nguyễn Văn B", age: 21, gender: "Nữ" },
    { id: "SV003", name: "Nguyễn Văn C", age: 19, gender: "Nam" },
  ]);
  const [editing, setEditing] = useState<Student | null>(null);

  const handleAddStudent = (student: Student) => {
    if (editing) {
      // update
      setStudents((prev) =>
        prev.map((s) => (s.id === editing.id ? { ...student } : s))
      );
      setEditing(null);
    } else {
      // add
      setStudents([...students, student]);
    }
  };

  const handleSearch = (keyword: string) => {
    setStudents((prev) =>
      prev.filter((s) => s.name.toLowerCase().includes(keyword.toLowerCase()))
    );
  };

  return (
    <div className="flex gap-6 p-6">
      <div className="flex-1">
        <Toolbar onSearch={handleSearch} />
        <StudentList
          students={students}
          onDelete={(id) =>
            setStudents((prev) => prev.filter((s) => s.id !== id))
          }
          onEdit={(student) => setEditing(student)}
        />
      </div>
      <StudentForm
        onSubmit={handleAddStudent}
        students={students}
        editing={editing}
      />
    </div>
  );
};

export default StudentManagement;
