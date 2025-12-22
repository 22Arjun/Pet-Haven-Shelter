import React from 'react'
import '../Elements.css';
export const Elements = ({name}) => {
  return (
    <span className='navElements' style={{alignContent: 'center', margin: '0 20px', fontSize: '16px', height: '20px', borderRadius: '8px'}}>
        {name}
    </span>
  )
}
