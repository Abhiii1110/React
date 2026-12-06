// src/components/PersonDetails.js

import React from 'react';
import { personsData } from '../data/personsData';

function calculateAge(dob) {
  const birthDate = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();

  const hasBirthdayPassedThisYear =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() && today.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassedThisYear) {
    age--;
  }

  return age;
}

function PersonDetails() {
  return (
    <div>
      <h2>Person Details</h2>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Date of Birth</th>
            <th>Age</th>
          </tr>
        </thead>
        <tbody>
          {personsData.map((person, index) => (
            <tr key={index}>
              <td>{person.name}</td>
              <td>{person.dateOfBirth}</td>
              <td>{calculateAge(person.dateOfBirth)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PersonDetails;
