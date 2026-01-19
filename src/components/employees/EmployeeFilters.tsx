import "./EmployeeFilter.css";
export default function EmployeeFilters({
  search,
  gender,
  status,
  onSearchChange,
  onGenderChange,
  onStatusChange,
}) {
  return (
    <div className="search-filter-container print:hidden">
      {/* Header */}
      <div className="search-filter-header">
        <h3 className="table-title">Filters</h3>

        <div className="search-filter-controls">
          {/* Search */}
          <div className="search-input-wrapper">
            <span className="search-icon">🔍</span>
            <input
              className="search-input"
              placeholder="Search by name..."
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          {/* Gender */}
          <div>
            <select
              className="filter-select"
              value={gender}
              onChange={(e) => onGenderChange(e.target.value)}
            >
              <option value="">All Genders</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          {/* Status */}
          <div>
            <select
              className="filter-select"
              value={status}
              onChange={(e) => onStatusChange(e.target.value)}
            >
              <option value="">All Status</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
