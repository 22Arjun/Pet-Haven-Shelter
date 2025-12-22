import './App.css';
import { NavBar } from './Components/NavBar'
import { Elements } from './Components/Elements';
import { Form } from './Components/Form';
import { Table } from './Components/Table'
import { useState } from 'react';


const App = () => {
  
  const [showForm, setShowForm] = useState(true);
  const [rows, setRows] = useState([]);
  const [formData, setFormData] = useState({
    petName: '',
    petType: '',
    breed: '',
    adopterName: '',
    email: '',
    phone: ''
  })


  const handleChange = (e) => {

    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev, 
      [name]: value
    }))

  }
  
      
  
      function addRow() { 
        setRows([...rows, formData])
        setFormData({
          petName: '',
          petType: '',
          breed: '',
          adopterName: '',
          email: '',
          phone: ''
        })
        setShowForm(false);
      }

    
  




  
  
  
  
  return (
    <>
    <div className='wrapper'>
      <div className="container">
        <NavBar style={{display: 'flex'}}>
          <img src="src/assets/nav-bar-logo.png" alt="Brand Logo" />
          <span style={{alignContent: 'center', fontSize: '28px', fontWeight: '100', color: '#cdc9c9ff'}}>|</span>
          <div style={{display: 'flex', alignItems: 'center'}}>
          <Elements name='Platform'></Elements>
          <Elements name='Use cases'></Elements>
          <Elements name='Learning'></Elements>
          <Elements name='Pricing'></Elements>
          <Elements name='Enterprise'></Elements>
          <Elements name='Company'></Elements>
          </div>
          <div style={{display: 'flex', alignItems: 'center', position: 'absolute', right: 0, top: '20px', fontFamily: 'TTnorm'}}>
            <div className='login'>Log in</div>
            <div className='signup'>Sign up →</div>   
          </div>
          

        </NavBar>

        {showForm ? (
          <Form 
          formData={formData}
          handleChange={handleChange}
          addRow={addRow} />) : (
          <Table toggleState={setShowForm} rows={ rows }/>)
          }

      
      </div>



      
    </div>

     
    </>
  )
}

export default App


