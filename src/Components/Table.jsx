import React from 'react';
import { Row } from '../Components/Row'

export const Table = ({ rows, toggleState }) => {
    
    const rowsComponent = rows.map((row, index) => <Row 
          key={index}
          petName={row.petName}
          petType={row.petType}
          breed={row.breed}
          adopterName={row.adopterName}
          email={row.email}
          phone={row.phone}
      />)
        

    
    return (
        <>
        <section style={{padding: '0', border: '1px solid black', margin: '20px', backgroundColor: 'white', borderRadius: '0px'}}>
            <Row style={{borderTop: '1px solid black', fontWeight: 400}}
                 petName='Pet Name'
                 petType='Pet Type'
                 breed='Breed'               
                 adopterName='Adopter Name'
                 email='Email'
                 phone='Phone'
                />

            { rowsComponent }

            

                
        </section>
            <button onClick={() => toggleState(true)} className='backButton' style={{width: '110px', height: '40px', cursor: 'pointer', fontSize: '18px', color: 'white', fontWeight: '500', border: 'none'}}>← Back</button>
        </>
        
    )
}