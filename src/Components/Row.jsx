import React from 'react'

export const Row = ({ petName, petType, breed, adopterName, email, phone, style}) => {
  return (
    <div style={{display: 'flex'}}>
        <div style={{border: '1px solid black', borderRight: '0.5px', borderTop: 'none', padding: '8px 12px', fontSize: '18px', width: '120px', alignContent: 'center', textAlign: 'center', fontWeight: 300, ...style}}>{ petName }</div>
        <div style={{border: '1px solid black', borderRight: '0.5px', borderTop: 'none', padding: '8px 12px', fontSize: '18px', width: '120px', alignContent: 'center', textAlign: 'center', fontWeight: 300, ...style}}>{ petType }</div>
        <div style={{border: '1px solid black', borderRight: '0.5px', borderTop: 'none', padding: '8px 12px', fontSize: '18px', width: '160px', alignContent: 'center', textAlign: 'center', fontWeight: 300, ...style}}>{ breed }</div>
        <div style={{border: '1px solid black', borderRight: '0.5px', borderTop: 'none', padding: '8px 12px', fontSize: '18px', width: '200px', alignContent: 'center', textAlign: 'center', fontWeight: 300, ...style}}>{ adopterName }</div>
        <div style={{border: '1px solid black', borderRight: '0.5px', borderTop: 'none', padding: '8px 12px', fontSize: '18px', width: '220px', alignContent: 'center', textAlign: 'center', fontWeight: 300, ...style}}>{ email }</div>
        <div style={{border: '1px solid black', padding: '8px 12px', borderTop: 'none', fontSize: '18px', width: '120px', alignContent: 'center', textAlign: 'center', fontWeight: 300, ...style}}>{ phone }</div>
    </div>
  )   
}
