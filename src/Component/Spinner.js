import React, { Component } from 'react'
import Ajax_loader from './Ajax_loader.gif'

const Spinner=()=>{
  
    return (
      <div className='text-center'>
        <img src={Ajax_loader} alt='loading'/>
      </div>
    )
  }


export default Spinner

