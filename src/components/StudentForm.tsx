import {
  Button,
  FormControl,
  FormHelperText,
  MenuItem,
  Select,
  TextField,
  type SelectChangeEvent,
} from "@mui/material";

import React from "react";
import type { Student } from "../utils/types";

interface StudentFormProps {
  onSubmit: (student: Student) => void;
  students?: Student[]; // dùng để kiểm tra trùng id, name
  editing?: Student | null; // chế độ sửa nếu có
}

type InputChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLTextAreaElement
>;
type FormChangeEvent = InputChangeEvent | SelectChangeEvent;

const StudentForm: React.FC<StudentFormProps> = ({
  onSubmit,
  students = [],
  editing,
}) => {
  const [form, setForm] = React.useState<Student>({
    id: "SV001",
    name: "Nguyễn Văn A",
    age: 20,
    gender: "Nam",
    birthday: "2025-11-11",
    hometown: "Hà Nội",
    address: "Hà Nội",
  });
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const idInputRef = React.useRef<HTMLInputElement | null>(null);

  // Khi chọn bản ghi để sửa, đổ dữ liệu vào form
  React.useEffect(() => {
    if (editing) {
      setForm({
        id: editing.id,
        name: editing.name,
        age: editing.age,
        gender: editing.gender,
        birthday: editing.birthday || "",
        hometown: editing.hometown || "",
        address: editing.address || "",
      });
      setErrors({});
    }
  }, [editing]);

  const handleChange = (e: FormChangeEvent) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: name === "age" ? Number(value) : value,
    });
  };

  const validate = (): Record<string, string> => {
    const newErrors: Record<string, string> = {};

    // Mã sinh viên
    if (!form.id?.trim()) {
      newErrors.id = "Mã sinh viên không được để trống";
    } else if (
      students.some(
        (s) =>
          s.id.trim().toLowerCase() === form.id.trim().toLowerCase() &&
          (!editing || s.id !== editing.id)
      )
    ) {
      newErrors.id = "Mã sinh viên không được phép trùng";
    }

    // Tên sinh viên
    if (!form.name?.trim()) {
      newErrors.name = "Tên sinh viên không được để trống";
    } else if (
      students.some(
        (s) =>
          (s.name || "").trim().toLowerCase() ===
            form.name.trim().toLowerCase() &&
          (!editing || s.id !== editing.id)
      )
    ) {
      newErrors.name = "Tên sinh viên không được phép trùng";
    }

    // Tuổi
    if (form.age === undefined || form.age === null || Number.isNaN(form.age)) {
      newErrors.age = "Tuổi không được để trống";
    } else if (Number(form.age) <= 0) {
      newErrors.age = "Tuổi phải lớn hơn 0";
    }

    // Ngày sinh
    if (!form.birthday || !form.birthday.trim()) {
      newErrors.birthday = "Ngày sinh không được để trống";
    } else if (new Date(form.birthday) > new Date()) {
      newErrors.birthday = "Ngày sinh không được là ngày trong tương lai";
    }

    // Nơi sinh
    if (!form.hometown?.trim()) {
      newErrors.hometown = "Nơi sinh không được để trống";
    }

    // Địa chỉ
    if (!form.address?.trim()) {
      newErrors.address = "Địa chỉ không được để trống";
    }

    return newErrors;
  };

  const handleSubmit = () => {
    const newErrors = validate();
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    onSubmit(form);

    setForm({
      id: "",
      name: "",
      age: 0,
      gender: "Nam",
      birthday: "",
      hometown: "",
      address: "",
    });
    // Xóa lỗi và focus về ô mã SV
    setErrors({});
    idInputRef.current?.focus();
  };

  return (
    <div className="w-1/3 p-4 border rounded-xl shadow">
      <h2 className="font-semibold mb-4">Thông Tin Sinh Viên</h2>
      <div className="flex flex-col gap-4">
        <TextField
          label="Mã sinh viên"
          name="id"
          value={form.id}
          onChange={handleChange}
          inputRef={idInputRef}
          fullWidth
          error={Boolean(errors.id)}
          helperText={errors.id}
        />
        <TextField
          label="Tên sinh viên"
          name="name"
          value={form.name}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.name)}
          helperText={errors.name}
        />
        <TextField
          label="Tuổi"
          name="age"
          type="number"
          value={form.age}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.age)}
          helperText={errors.age}
        />
        <FormControl fullWidth>
          <Select
            name="gender"
            value={form.gender}
            onChange={handleChange}
            fullWidth
          >
            <MenuItem value="Nam">Nam</MenuItem>
            <MenuItem value="Nữ">Nữ</MenuItem>
          </Select>
          <FormHelperText></FormHelperText>
        </FormControl>
        <TextField
          type="date"
          label="Ngày sinh"
          name="birthday"
          value={form.birthday}
          onChange={handleChange}
          fullWidth
          InputLabelProps={{ shrink: true }}
          error={Boolean(errors.birthday)}
          helperText={errors.birthday}
        />
        <TextField
          label="Nơi sinh"
          name="hometown"
          value={form.hometown}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.hometown)}
          helperText={errors.hometown}
        />
        <TextField
          label="Địa chỉ"
          name="address"
          value={form.address}
          onChange={handleChange}
          fullWidth
          error={Boolean(errors.address)}
          helperText={errors.address}
        />
        <Button variant="contained" color="primary" onClick={handleSubmit}>
          Submit
        </Button>
      </div>
    </div>
  );
};

export default StudentForm;
