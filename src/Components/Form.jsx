import React from 'react';
import { NavBar } from './NavBar';
import { Input } from './Input';

export const Form = () => {
    

    return (
        <NavBar style={{padding: '26px 30px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '660px', marginTop: '10px', height: '730px', '--border-radius': '11px', borderRadius: '10px', '--nav-gradient': 'linear-gradient(to bottom right, rgba(47, 0, 255, 0.7), rgba(210, 35, 35, 0.76))', '--box-shadow': '-3px -2px 18px rgba(28, 17, 143, 0.18), 3px 2px 18px rgba(210, 35, 35, 0.16)'}}>
            <h2 style={{fontWeight: '400', marginTop: '16px'}}>Pet Adoption Form</h2>

            <Input>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Pet Name</h4>
            </Input>
            
            <Input>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Pet Type</h4>
            </Input>

            <Input>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Breed</h4>
            </Input>

            <Input>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Your Name</h4>
            </Input>

            <Input>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Email</h4>
            </Input>

            <Input>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Phone</h4>
            </Input>

            <button style={{width: '524px', height: '48px', margin: '14px', marginBottom: '0px', borderRadius: '6px', fontSize: '15px', fontWeight: '500', color: '#fff', backgroundColor: 'rgba(199, 111, 39, 1)', border: 'none'}}>Submit</button>


        </NavBar>
    )
}