import React, { Children } from 'react';


export const NavBar = ({children, style}) => {
console.log(style);
    return (

            <div className={'nav'} style={style}>

                {children}  
            
            </div>
             
    )
}
