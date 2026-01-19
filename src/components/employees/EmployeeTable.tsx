import { useState } from "react";
import Modal from "../common/Modal/Modal";
import "./EmployeeTable.css";

export default function EmployeeTable({
  employees = [],
  onEdit,
  onDelete,
  onToggleStatus,
  onPrint,
}) {
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  if (!Array.isArray(employees)) {
    return <p className="table-empty">Loading employees...</p>;
  }

  return (
    <div className="table-container">
      {/* Header */}
      <div className="table-header">
        <h3 className="table-title">Employee List</h3>

        <div className="table-actions">
          <button className="table-btn secondary" onClick={onPrint}>
            🖨 Print
          </button>
        </div>
      </div>

      {/* Table */}
      {employees.length === 0 ? (
        <div className="table-empty">No employees found</div>
      ) : (
        <div className="table-wrapper">
          <table className="employee-table">
            <thead>
              <tr>
                <th>Emp ID</th>
                <th>Profile</th>
                <th>Name</th>
                <th>Gender</th>
                <th>DOB</th>
                <th>State</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td className="employee-id">{emp.employeeId}</td>

                  {/* Profile Image */}
                  <td>
                    <img
                      src={emp.profileImage || "https://via.placeholder.com/40"}
                      alt="profile"
                      className="employee-profile-img"
                      onClick={() =>
                        emp.profileImage && setPreviewImage(emp.profileImage)
                      }
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          "https://via.placeholder.com/40";
                      }}
                    />
                  </td>

                  <td className="employee-name">{emp.fullName}</td>
                  <td className="text-gray">{emp.gender}</td>
                  <td className="text-gray">{emp.dob}</td>
                  <td className="text-gray">{emp.state}</td>

                  {/* Status Toggle */}
                  <td>
                    <button
                      className={`toggle-switch ${
                        emp.isActive ? "active" : "inactive"
                      }`}
                      onClick={() => onToggleStatus(emp.id)}
                    >
                      <span className="toggle-switch-thumb" />
                    </button>
                  </td>

                  {/* Actions */}
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn edit"
                        onClick={() => onEdit(emp)}
                      >
                        ✏️
                      </button>
                      <button
                        className="action-btn delete"
                        onClick={() => onDelete(emp.id)}
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Image Preview Modal */}
      <Modal
        isOpen={!!previewImage}
        title="Profile Image"
        onCancel={() => setPreviewImage(null)}
        hideFooter
      >
        <img
          src={previewImage || ""}
          alt="preview"
          style={{ width: "100%", borderRadius: "8px" }}
        />
      </Modal>
    </div>
  );
}
