// src/components/AllUsersComponent.js

import React, { useState } from 'react';
import { users as initialUsers } from '../data/users';
import SingleUserComponent from './SingleUserComponent';

function AllUsersComponent() {
  const [userList, setUserList] = useState([]);
  const [showUsers, setShowUsers] = useState(false);

  const handleToggleUsers = () => {
    if (showUsers) {
      // Delete all users
      setUserList([]);
      setShowUsers(false);
    } else {
      // Add all users
      setUserList(initialUsers);
      setShowUsers(true);
    }
  };

  const handleDeleteUser = (userId) => {
    const updatedUsers = userList.filter(user => user.id !== userId);
    setUserList(updatedUsers);
    if (updatedUsers.length === 0) {
      setShowUsers(false);
    }
  };

  return (
    <div>
      <button onClick={handleToggleUsers}>
        {showUsers ? "Delete All Users" : "Add All Users"}
      </button>

      {showUsers && userList.length > 0 && (
        <table border="1" cellPadding="10" style={{ marginTop: '20px' }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Address</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {userList.map(user => (
              <SingleUserComponent key={user.id} user={user} onDelete={handleDeleteUser} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default AllUsersComponent;
