import React, { useState, useEffect } from 'react';
import UserList from './components/UserList';
import UserForm from './components/UserForm';
import FilterPopup from './components/FilterPopup';
import './App.css';

const USERS_API_URL = 'https://jsonplaceholder.typicode.com/users';

function App() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [editingUser, setEditingUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [filters, setFilters] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [sortField, setSortField] = useState(null);
  const [sortOrder, setSortOrder] = useState('asc');
  const [paginationLimit, setPaginationLimit] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);

  // Fetch users from API
  useEffect(() => {
    fetchUsers();
  }, []);

  // Apply filters, search, sort whenever dependencies change
  useEffect(() => {
    applyFiltersSearchSort();
  }, [users, filters, searchTerm, sortField, sortOrder]);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(USERS_API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      const data = await response.json();
      // Map data to include department (mocked)
      const usersWithDept = data.map(user => ({
        ...user,
        department: user.company?.name || 'N/A',
        firstName: user.name.split(' ')[0],
        lastName: user.name.split(' ').slice(1).join(' ') || '',
      }));
      setUsers(usersWithDept);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const applyFiltersSearchSort = () => {
    let tempUsers = [...users];

    // Filter
    if (filters.firstName) {
      tempUsers = tempUsers.filter(user =>
        user.firstName.toLowerCase().includes(filters.firstName.toLowerCase())
      );
    }
    if (filters.lastName) {
      tempUsers = tempUsers.filter(user =>
        user.lastName.toLowerCase().includes(filters.lastName.toLowerCase())
      );
    }
    if (filters.email) {
      tempUsers = tempUsers.filter(user =>
        user.email.toLowerCase().includes(filters.email.toLowerCase())
      );
    }
    if (filters.department) {
      tempUsers = tempUsers.filter(user =>
        user.department.toLowerCase().includes(filters.department.toLowerCase())
      );
    }

    // Search (search across firstName, lastName, email, department)
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      tempUsers = tempUsers.filter(
        user =>
          user.firstName.toLowerCase().includes(term) ||
          user.lastName.toLowerCase().includes(term) ||
          user.email.toLowerCase().includes(term) ||
          user.department.toLowerCase().includes(term)
      );
    }

    // Sort
    if (sortField) {
      tempUsers.sort((a, b) => {
        const aField = a[sortField] ? a[sortField].toLowerCase() : '';
        const bField = b[sortField] ? b[sortField].toLowerCase() : '';
        if (aField < bField) return sortOrder === 'asc' ? -1 : 1;
        if (aField > bField) return sortOrder === 'asc' ? 1 : -1;
        return 0;
      });
    }

    setFilteredUsers(tempUsers);
    setCurrentPage(1); // Reset to first page on filter/search/sort change
  };

  const handleAddClick = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  const handleEditClick = user => {
    setEditingUser(user);
    setShowForm(true);
  };

  const handleDeleteClick = async userId => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`${USERS_API_URL}/${userId}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error('Failed to delete user');
      }
      // Remove user locally since API doesn't actually delete
      setUsers(prev => prev.filter(user => user.id !== userId));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFormSubmit = async userData => {
    setLoading(true);
    setError(null);
    try {
      if (editingUser) {
        // Edit user
        const response = await fetch(`${USERS_API_URL}/${editingUser.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData),
        });
        if (!response.ok) {
          throw new Error('Failed to update user');
        }
        // Update locally
        setUsers(prev =>
          prev.map(user =>
            user.id === editingUser.id ? { ...userData, id: editingUser.id } : user
          )
        );
      } else {
        // Add user
        const response = await fetch(`${USERS_API_URL}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(userData),
        });
        if (!response.ok) {
          throw new Error('Failed to add user');
        }
        const newUser = await response.json();
        // Add locally with a new id (simulate)
        newUser.id = users.length ? Math.max(...users.map(u => u.id)) + 1 : 1;
        setUsers(prev => [...prev, { ...userData, id: newUser.id }]);
      }
      setShowForm(false);
      setEditingUser(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterApply = newFilters => {
    setFilters(newFilters);
    setShowFilter(false);
  };

  const handleSort = field => {
    if (sortField === field) {
      setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortField(field);
      setSortOrder('asc');
    }
  };

  // Pagination calculations
  const totalUsers = filteredUsers.length;
  const totalPages = Math.ceil(totalUsers / paginationLimit);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * paginationLimit,
    currentPage * paginationLimit
  );

  return (
    <div className="app-container">
      <h1>User Management Dashboard</h1>
      {error && <div className="error-message">{error}</div>}
      <div className="controls">
        <button onClick={handleAddClick}>Add User</button>
        <button onClick={() => setShowFilter(true)}>Filter</button>
        <input
          type="text"
          placeholder="Search..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <select
          value={paginationLimit}
          onChange={e => setPaginationLimit(Number(e.target.value))}
          className="pagination-select"
        >
          {[10, 25, 50, 100].map(limit => (
            <option key={limit} value={limit}>
              {limit} per page
            </option>
          ))}
        </select>
      </div>

      <UserList
        users={paginatedUsers}
        onEdit={handleEditClick}
        onDelete={handleDeleteClick}
        onSort={handleSort}
        sortField={sortField}
        sortOrder={sortOrder}
      />

      <div className="pagination-controls">
        <button
          onClick={() => setCurrentPage(p => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          Prev
        </button>
        <span>
          Page {currentPage} of {totalPages}
        </span>
        <button
          onClick={() => setCurrentPage(p => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next
        </button>
      </div>

      {showForm && (
        <UserForm
          user={editingUser}
          onSubmit={handleFormSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingUser(null);
          }}
        />
      )}

      {showFilter && (
        <FilterPopup
          filters={filters}
          onApply={handleFilterApply}
          onCancel={() => setShowFilter(false)}
        />
      )}

      {loading && <div className="loading-overlay">Loading...</div>}
    </div>
  );
}

export default App;