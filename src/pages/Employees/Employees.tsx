import { useEffect, useState } from "react";
import EmployeeForm from "../../components/employees/EmployeeForm";
import EmployeeTable from "../../components/employees/EmployeeTable";
import EmployeeFilters from "../../components/employees/EmployeeFilters";
import Modal from "../../components/common/Modal/Modal";

const API_URL = "http://localhost:5001/employees";

export default function Employees() {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);

  // Filters
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("");
  const [status, setStatus] = useState("");

  // Delete modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedEmployeeId, setSelectedEmployeeId] = useState(null);

  // Loading
  const [loading, setLoading] = useState(false);

  /* ---------------- FETCH EMPLOYEES ---------------- */
  useEffect(() => {
    setLoading(true);
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  /* ---------------- ADD EMPLOYEE ---------------- */
  const addEmployee = async (employee) => {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(employee),
    });

    const savedEmployee = await res.json();
    setEmployees((prev) => [...prev, savedEmployee]);
  };

  /* ---------------- UPDATE EMPLOYEE ---------------- */
  const updateEmployee = async (updatedEmployee) => {
    await fetch(`${API_URL}/${updatedEmployee.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedEmployee),
    });

    setEmployees((prev) =>
      prev.map((emp) =>
        emp.id === updatedEmployee.id ? updatedEmployee : emp,
      ),
    );
    setEditingEmployee(null);
  };

  /* ---------------- DELETE EMPLOYEE ---------------- */
  const confirmDelete = (id) => {
    setSelectedEmployeeId(id);
    setShowDeleteModal(true);
  };

  const handleDelete = async () => {
    await fetch(`${API_URL}/${selectedEmployeeId}`, {
      method: "DELETE",
    });

    setEmployees((prev) => prev.filter((emp) => emp.id !== selectedEmployeeId));
    setShowDeleteModal(false);
    setSelectedEmployeeId(null);
  };

  /* ---------------- TOGGLE STATUS ---------------- */
  const toggleStatus = async (id) => {
    const emp = employees.find((e) => e.id === id);
    const updated = { ...emp, isActive: !emp.isActive };

    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });

    setEmployees((prev) => prev.map((e) => (e.id === id ? updated : e)));
  };

  /* ---------------- PRINT ---------------- */
  const printEmployees = () => {
    window.print();
  };

  /* ---------------- FILTER LOGIC ---------------- */
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch = emp.fullName
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGender = gender ? emp.gender === gender : true;

    const matchesStatus =
      status === "active"
        ? emp.isActive
        : status === "inactive"
          ? !emp.isActive
          : true;

    return matchesSearch && matchesGender && matchesStatus;
  });

  /* ---------------- UI ---------------- */
  return (
    <div>
      <EmployeeForm
        onAdd={addEmployee}
        onUpdate={updateEmployee}
        editingEmployee={editingEmployee}
        onCancel={() => setEditingEmployee(null)}
      />

      <EmployeeFilters
        search={search}
        gender={gender}
        status={status}
        onSearchChange={setSearch}
        onGenderChange={setGender}
        onStatusChange={setStatus}
      />

      {loading ? (
        <p>Loading employees...</p>
      ) : (
        <EmployeeTable
          employees={filteredEmployees}
          onEdit={setEditingEmployee}
          onDelete={confirmDelete}
          onToggleStatus={toggleStatus}
          onPrint={printEmployees}
        />
      )}

      <Modal
        isOpen={showDeleteModal}
        title="Delete Employee"
        message="Are you sure you want to delete this employee?"
        onConfirm={handleDelete}
        onCancel={() => setShowDeleteModal(false)}
      />
    </div>
  );
}
