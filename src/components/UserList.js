import React from 'react';
import './UserList.css';

function UserList({ users, onEdit, onDelete, onSort, sortField, sortOrder }) {
  const renderSortIcon = (field) => {
    if (sortField !== field) return null;
    return sortOrder === 'asc' ? ' ▲' : ' ▼';
  };

  return (
    <table className="user-list-table">
      <thead>
        <tr>
          <th onClick={() => onSort('id')}>ID{renderSortIcon('id')}</th>
          <th onClick={() => onSort('firstName')}>First Name{renderSortIcon('firstName')}</th>
          <th onClick={() => onSort('lastName')}>Last Name{renderSortIcon('lastName')}</th>
          <th onClick={() => onSort('email')}>Email{renderSortIcon('email')}</th>
          <th onClick={() => onSort('department')}>Department{renderSortIcon('department')}</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.length === 0 ? (
          <tr>
            <td colSpan="6" className="no-users">No users found.</td>
          </tr>
        ) : (
          users.map(user => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.firstName}</td>
              <td>{user.lastName}</td>
              <td>{user.email}</td>
              <td>{user.department}</td>
              <td>
                <button onClick={() => onEdit(user)}>Edit</button>
                <button onClick={() => onDelete(user.id)} className="delete-button">Delete</button>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

export default UserList;
