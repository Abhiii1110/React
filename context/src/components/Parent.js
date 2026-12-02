import React from 'react'
import { Child } from './Child'

export default function Parent() {
  return (
    <div>
        <h1>I am Parent</h1>
        <Child name={'Abhi'} age={20} />
    </div>
  )
}
