// import logo from './logo.svg';
import './App.css';
import React from 'react';
// import AllUsersComponent from './components/AllUsersComponent';
// import TaskList from './components/TaskList';
// import PersonDetails from './components/PersonDetails';
// import Greeting from './components/Greeting';
// import LoginStatus from './components/LoginStatus';
import AllUsersComponent from './components/AllUsersComponent';

function App() {
  return (
    <div className="app">
      {/* <h1>Based on current system time</h1> */}
      {/* <PersonDetails /> */}
      {/* <Greeting /> */}
      {/* <LoginStatus /> */}
      <h1>User Management System</h1>
      <AllUsersComponent />
      {/* <AllUsersComponent /> */}
      {/* <TaskList /> */}
    </div>
  );
}

export default App;
