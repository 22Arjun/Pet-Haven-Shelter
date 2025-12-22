import React from 'react';



export const Input = ({ children, name, value, onChange }) => {
    

    
    return (
        <div style={{margin: '6px 0'}}>
            
            { children }
            <input 
                name={name}
                value={value}
                onChange={onChange}

            required type="text" style={{width: '500px', height: '32px', borderRadius: '6px', padding: '8px 12px', border: 'none', boxShadow: '0px 0px 1px rgba(210, 42, 42, 1)', fontSize: '17px', lineHeight: 32, textAlign: 'left'}}/>
        </div>
    )
}