import React, { useState, useEffect } from 'react';
import './FilterPopup.css';

function FilterPopup({ filters, onApply, onCancel }) {
  const [firstName, setFirstName] = useState(filters.firstName || '');
  const [lastName, setLastName] = useState(filters.lastName || '');
  const [email, setEmail] = useState(filters.email || '');
  const [department, setDepartment] = useState(filters.department || '');

  useEffect(() => {
    setFirstName(filters.firstName || '');
    setLastName(filters.lastName || '');
    setEmail(filters.email || '');
    setDepartment(filters.department || '');
  }, [filters]);

  const handleApply = () => {
    onApply({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      department: department.trim(),
    });
  };

  const handleClear = () => {
    setFirstName('');
    setLastName('');
    setEmail('');
    setDepartment('');
  };

  return (
    <div className="filter-popup-overlay">
      <div className="filter-popup-container">
        <h3>Filter Users</h3>
        <div className="filter-group">
          <label>First Name</label>
          <input
            type="text"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Last Name</label>
          <input
            type="text"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Email</label>
          <input
            type="text"
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
        </div>
        <div className="filter-group">
          <label>Department</label>
          <input
            type="text"
            value={department}
            onChange={e => setDepartment(e.target.value)}
          />
        </div>
        <div className="filter-buttons">
          <button onClick={handleApply}>Apply</button>
          <button onClick={handleClear} className="clear-button">Clear</button>
          <button onClick={onCancel} className="cancel-button">Cancel</button>
        </div>
      </div>
    </div>
  );
}

export default FilterPopup;
