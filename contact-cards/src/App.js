// import logo from './logo.svg';
import React from 'react';
import ContactCard from './ContactCard';
import './App.css';

const contacts = [
  {
    name: "Abhishek Vikas Bhise",
    email: "abhishek@example.com",
    phone: "123",
    address: "Pune"
  },
  {
    name: "Shantanu Vilas Pawar",
    email: "Shan@example.com",
    phone: "456",
    address: "Kolhapur"
  },
  {
    name: "Tulsi Das Khan",
    email: "tulsi@example.com",
    phone: "789",
    address: "Shaitan gali khatra mehel andher nagar shamshan ke samne"
  }
];

function App() {
  return (
    <div className="App">
      <h1>Contact List</h1>
      <div className="card-container">
        {contacts.map((contact, index) => (
          <ContactCard
            key={index}
            name={contact.name}
            email={contact.email}
            phone={contact.phone}
            address={contact.address}
          />
        ))}
      </div>
      
    </div>
  );
}

export default App;
