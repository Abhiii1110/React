import React from 'react'
import { GrandChildComp } from './GrandChildComp'

export const ChildComp = () => {
  return (
    <div>
        <h1>Child component</h1>
        <GrandChildComp />
    </div>
  )
}
