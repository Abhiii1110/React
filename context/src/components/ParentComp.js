import React, { createContext } from 'react'
import { ChildComp } from './ChildComp';

const contexts = createContext();

 const ParentComp = () => {
    const name = 'Abhi';
  return (
    <div>
        <h1>Parent Component</h1>
        <contexts.Provider value={name}>
            <ChildComp />


        </contexts.Provider>

    </div>
  )
}

export {ParentComp, contexts}