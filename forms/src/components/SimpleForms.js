import React, { useState } from 'react'

export default function SimpleForms() {
    const [name,setName] = useState();
    const [email,setEmail] = useState();

    function handleClick(e){
        alert(`Name: ${name} Email: ${email}`);
    }

  return (
    <div>
        <h1>Simple React Form</h1>
        <strong>Name: </strong>
        <input type='text' value={name} placeholder='Enter Your Name' onChange={(e)=>setName(e.target.value)}/><br/>
        <strong>Email: </strong>
        <input type='email' value={email} placeholder='Enter Your Email' onChange={(e)=>setEmail(e.target.value)}/><br/>
        <button onClick={handleClick}>Submit</button>
    </div>
  )
}
