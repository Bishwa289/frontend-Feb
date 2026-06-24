import React from 'react'


export default function greeting(props) {
  return (
    <div>
      <h3>Hello, {props.love} you are looking very pretty today</h3>
      <h3>Sorry I am not intrested {props.reac} so {props.res}</h3>
    </div>
  )
}
