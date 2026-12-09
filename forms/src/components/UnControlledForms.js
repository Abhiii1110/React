import React, { useRef } from 'react'

export const UnControlledForms = () => {
    const nameRef = useRef();


  return (
    <div>
        <input type='text' ref={nameRef}/> 
        <button onClick={()=> alert(`my name is ${nameRef.current.value}`)} >Submit</button>
    </div>
  )
}
