import React, { useContext } from 'react'
import { contexts } from './ParentComp';

export const GrandChildComp = () => {
    const shantanu = useContext(contexts);
  return (
    <div>
        <h1>GrandChild component</h1>
        <h2>{shantanu}</h2>

    </div>
  )
}
