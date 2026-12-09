import React, { useState } from 'react'

export default function ControlledForm() {
    const [name, setName] = useState('');

    const handleClick = () => {
        alert(`My name is ${name}`);
        console.log(name);
    }


  return (
    <div>
        <input type='text' value={name} onChange={(e)=> setName(e.target.value)}/>
        <button onClick={handleClick} >Submit</button>
    </div>
  )
}
