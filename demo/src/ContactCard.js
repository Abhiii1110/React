import React from 'react';
import './ContactCard.css';  // Importing external CSS for styling

// ContactCard component accepts props and displays contact information
const ContactCard = ({ name, email, phone, address }) => {
  return (
    <div className="contact-card">
      <h3 className="contact-name">{name}</h3>
      <p className="contact-email"><strong>Email:</strong> {email}</p>
      <p className="contact-phone"><strong>Phone:</strong> {phone}</p>
      <p className="contact-address"><strong>Address:</strong> {address}</p>
    </div>
  );
};

export default ContactCard;
