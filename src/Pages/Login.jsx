import React, { useContext, useState } from 'react';
import './Login.css'; // Optional: create a separate CSS file for styling
import { UserContext } from '../Context/UserContext';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { NavLink } from 'react-router-dom';
import { colors } from '@mui/material';


function Login() {



    let {users, setUser}= useContext(UserContext)
    let navigate=useNavigate()
    let [email, setemail]=useState(' ')
    let [password, setpassword]= useState(' ')
    let [error, seterror]=useState(' ')

    function handleSumbit(event)
    {
        let loginRequest={
          email:email,
          password:password
        }

        event.preventDefault();
        axios.post("http://localhost:8080/api/users/login",loginRequest).then((res)=>{
          console.log(res);
          if(res.data!='Invalid email or password'){
            setUser(email);
            navigate('/')
          }
          else{
            seterror("Invalid Credentials")
          }
        }).catch((error)=>{
          console.log(error);
          alert("Something went wrong try again")
          
        })
    }


  return (
    <div className="login-container">
      <h2>🔐 Login</h2>
      <form className="login-form" onSubmit={handleSumbit}>
        {error && <p style={{color:'red', textAlign:'center'}}>{error}</p>}
        {/* <input type='text' name='' id='' placeholder='username' className='form-control'onChange={(e)=>{setusername(e.target.value)}}/> 
        <input type='text' name='' id='' placeholder='password' className='form-control'onChange={(e)=>{setpassword(e.target.value)}}/>  */}
        <div className="form-group">
          <label>Email:</label>
          <input type="email" placeholder="Enter your email" required onChange={(e)=>{setemail(e.target.value)}} />
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input type="password" placeholder="Enter your password" required onChange={(e)=>{setpassword(e.target.value)}} />
        </div>

        <button type="submit" className="btn-login">Login</button>
      </form>
    </div>
  );
}

export default Login;