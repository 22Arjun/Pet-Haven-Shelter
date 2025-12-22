import React from 'react';
import { NavBar } from './NavBar';
import { Input } from './Input';
// import {useState} from 'react';


export const Form = ({ addRow, handleChange, formData }) => {




    return (

        <NavBar style={{padding: '26px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '660px', marginTop: '16px', height: '720px', '--border-radius': '11px', borderRadius: '10px', '--nav-gradient': 'linear-gradient(to bottom right, rgba(47, 0, 255, 0.7), rgba(210, 35, 35, 0.76))', '--box-shadow': '-3px -2px 18px rgba(28, 17, 143, 0.18), 3px 2px 18px rgba(210, 35, 35, 0.16)'}}>
            <h2 style={{backgroundColor: '#da88303b', userSelect: 'none', fontFamily: 'TTnorm', marginTop: '16px', color: '#3b3b3bff', padding: '6px 14px', borderRadius: '8px'}}>Pet Adoption Form</h2>

            <Input name={"petName"} value={formData.petName} onChange={handleChange}>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Pet Name</h4>
            </Input>
            
            <Input name={"petType"} value={formData.petType} onChange={handleChange}>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Pet Type</h4>
            </Input>
                            
            <Input name={"adopterName"} value={formData.adopterName} onChange={handleChange}>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Breed</h4>
            </Input>

            <Input name={"breed"} value={formData.breed} onChange={handleChange}>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Your Name</h4>
            </Input>

            <Input name={"email"} value={formData.email} onChange={handleChange}>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Email</h4>
            </Input>

            <Input name={"phone"} value={formData.phone} onChange={handleChange}>
                <h4 style={{margin: '8px', marginLeft: 0, padding: 0, fontSize: '14px', fontWeight: '300'}}>Phone</h4>
            </Input>

            <button onClick={addRow}  className='submitButton' type='submit' style={{fontFamily: 'TTnorm', width: '524px', height: '48px', margin: '14px', marginBottom: '0px', borderRadius: '6px', fontSize: '15px', fontWeight: '500', color: '#fff', cursor: 'pointer', border: 'none'}}>Submit</button>


        </NavBar>
    )
}