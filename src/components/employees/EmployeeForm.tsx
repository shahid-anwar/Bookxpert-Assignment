import { useEffect, useState } from "react";
import "./EmployeeForm.css";
type Employee = {
  id?: number;
  employeeId: string;
  profileImage: string;
  fullName: string;
  gender: string;
  dob: string;
  state: string;
  isActive: boolean;
};

type Props = {
  onAdd: (employee: Employee) => void;
  onUpdate: (employee: Employee) => void;
  editingEmployee: Employee | null;
  onCancel: () => void;
};

const initialFormState: Employee = {
  employeeId: "",
  profileImage: "",
  fullName: "",
  gender: "",
  dob: "",
  state: "",
  isActive: true,
};

export default function EmployeeForm({
  onAdd,
  onUpdate,
  editingEmployee,
  onCancel,
}: Props) {
  const [formData, setFormData] = useState<Employee>(initialFormState);
  const [preview, setPreview] = useState<string>("");

  /* ---------------- LOAD EDIT DATA ---------------- */
  useEffect(() => {
    if (editingEmployee) {
      setFormData(editingEmployee);
      setPreview(editingEmployee.profileImage || "");
    } else {
      setFormData(initialFormState);
      setPreview("");
    }
  }, [editingEmployee]);

  /* ---------------- HANDLE CHANGE ---------------- */
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  /* ---------------- IMAGE UPLOAD ---------------- */
  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setPreview(reader.result as string);
      setFormData((prev) => ({
        ...prev,
        profileImage: reader.result as string,
      }));
    };
    reader.readAsDataURL(file);
  };

  /* ---------------- VALIDATION ---------------- */
  const isValid =
    formData.fullName && formData.gender && formData.dob && formData.state;

  /* ---------------- SUBMIT ---------------- */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValid) return;

    if (editingEmployee) {
      onUpdate(formData);
    } else {
      onAdd({
        ...formData,
        employeeId: `EMP${Date.now()}`,
      });
    }

    setFormData(initialFormState);
    setPreview("");
  };

  /* ---------------- UI ---------------- */
  return (
    <form className="employee-form" onSubmit={handleSubmit}>
      <h3>{editingEmployee ? "Edit Employee" : "Add Employee"}</h3>

      <div className="form-container">
        <div>
          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className="input-name"
            required
          />
        </div>
        <div>
          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
            className="filter-select"
            required
          >
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
          </select>
        </div>
        <div>
          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
            className="filter-select"
            required
          />
        </div>
        <div>
          <select
            name="state"
            value={formData.state}
            onChange={handleChange}
            className="filter-select"
            required
          >
            <option value="">Select State</option>
            <option value="Maharashtra">Maharashtra</option>
            <option value="Delhi">Delhi</option>
            <option value="Gujarat">Gujarat</option>
            <option value="Tamil Nadu">Tamil Nadu</option>
            <option value="Uttar Pradesh">Uttar Pradesh</option>
          </select>
        </div>
        <div>
          <label className="checkbox">
            <input
              type="checkbox"
              name="isActive"
              checked={formData.isActive}
              onChange={handleChange}
            />
            Active
          </label>
        </div>
        <div>
          <input type="file" accept="image/*" onChange={handleImageChange} />

          {preview && (
            <img src={preview} alt="Preview" className="image-preview" />
          )}
        </div>
        <div className="form-actions">
          <button type="submit" disabled={!isValid}>
            {editingEmployee ? "Update" : "Add"}
          </button>

          {editingEmployee && (
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
