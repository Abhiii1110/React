import React from 'react'
import GrandChild from './GrandChild'

export const Child = (props) => {
  return (
    <div>
        <h1>I am a Child</h1>
        <GrandChild n={props.name} a={props.age} />


    </div>
  )
}
