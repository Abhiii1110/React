import React, { useMemo } from 'react'

export const ExpensiveComponent = ({ num }) => {
    const expensiveCalculation = (n) =>{
        console.log("Calculating...");
        return n*2;
    }

    const result = useMemo(()=> expensiveCalculation(num),[num]);
  return (
    <div>
        <h1>Result from Expensive Co,ponent</h1>
        <h2>Result : {result}</h2>
        
    </div>
  )
}
