import React from 'react'

function Button(props) {
  return (
    <div>
        <div className={props.className} onClick={props.onClick}>
            <button>{props.label}</button>
        </div>
    </div>
  )
}

export default Button