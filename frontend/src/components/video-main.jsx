import { BrowserRouter, Link, useNavigate } from 'react-router-dom';
import $ from "jquery";
import { useEffect, useState } from 'react';
import axios from "axios";
import { TextField,Button } from '@mui/material';
//import { BrowserRouter, Link, useNavigate, } from 'react-router-dom';

 function RegisterLink(){
    return (
      <div>
        <Link to="/uregister" className='btn btn-light mt-2'>Account Not found - Register</Link>
      </div>
    )
  }

export function VideosMain(){

    const [userName,setUserName]=useState('');
    const [users,setUsers]=useState([{UserId:'',UserName:'',Password:'',Email:'',Mobile:''}]);
    const [userError,setUserError]=useState('');
    
  
    useEffect(()=>{
      axios.get('http://127.0.0.1:2200/users')
      .then(response=>{
         setUsers(response.data);
      })
    },[]);
  
    function handleNameChange(e){
      setUserName(e.target.value); 
    }
    
    
    const [userEmail,setEmail]= useState('');
     
    function handleEmailChange(e){
      setEmail(e.target.value);
    }
  
    function handleGetStartedClick(){
      
      var user =users.find(item=>item.Email==userEmail);
       if(user===undefined){
          //navigate('/user-password');
        setUserError(<RegisterLink/>);
       }
    }


    return(
        <div>
          <main className='d-flex justify-content-center mt-4'>
          <div>
            <h1>Watch Video Any Where</h1>
            <p className='text-center mt-4 mb-4'>Please register for more technology videos</p>
          <div className='input-group '>
              <input onChange={handleEmailChange} type='email' className='form-control' placeholder='your email address'/>
              <Button onClick={handleGetStartedClick} variant='contained' color='error'>Get Started</Button>
          </div>
            <p className='text-danger'> {userError} </p>
          </div>
        </main>  
        </div>
    )
}