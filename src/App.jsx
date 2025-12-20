import React from 'react'
import './App.css';
import { NavBar } from './Components/NavBar.jsx'
// import { Header } from './Components/Header';
import { Form } from './Components/Form';
// import { Table } from './Components/Table';
// import { useState, useEffect } from 'react';


const App = () => {
  
  
 
  
  return (
    <>
    <div className='wrapper'>
      <div className="container">
        <NavBar style={{display: 'flex'}}>
          <img src="src/assets/nav-bar-logo.png" alt="Brand Logo" />
          <h1 style={{margin: '0px'}}>Big Brother is watching you</h1>
          <span style={{marginTop: '42px'}}>Queensland reignite the situation again</span>


        </NavBar>

        <Form>

        </Form>
      
      </div>

      
    </div>

     
    </>
  )
}

export default App


