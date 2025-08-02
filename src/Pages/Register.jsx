import React, { useState } from 'react';
import './Register.css';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

function Register() {
  let [name, setname]=useState(' ');
  let [email, setemail]=useState(' ');
  let [phone,setphone]=useState(' ');
  let [password, setpassword]=useState(' ');
  let [confirmPassword, setconfirmpassword]=useState(' ');

  let navigate=useNavigate()
  function handleSubmit(event)
  {

        event.preventDefault();

    if(password===confirmPassword){

   
    let user={
      name:name,
      email:email,
      phone:phone,
      password:password,
    }
    console.log(user);
    
    axios.post("http://localhost:8080/api/users",user).then((res)=>{
      console.log(res);
    }).catch((error)=>{
      console.log(error);
      
    })
    navigate('/Login')
    }
     else{

      alert("Password and confirm password is not matching")
     }

    
   


    }
 

  return (
    <div className="registration-bg">
      <div className="registration-container">
        <h2>Create Your Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input type="text" className="form-control" placeholder="👤 Full Name" required onChange={(event)=>{setname(event.target.value)} }/>
          </div>
          <div className="form-group">
            <input type="email" className="form-control" placeholder="📧 Email" required onChange={(event)=>{setemail(event.target.value)}} />
          </div>
          <div className="form-group">
            <input type="tel" className="form-control" placeholder="📱 Mobile Number" required onChange={(event)=>{setphone(event.target.value)}} />
          </div>
          <div className="form-group">
            <input type="password" className="form-control" placeholder="🔒 Password" required onChange={(event)=>{setpassword(event.target.value)}} />
          </div>
           <div className="form-group">
            <input type="password" className="form-control" placeholder="🔐 Confirm Password" required />
          </div>
          <button type="submit" className="btn-submit">Register 🚀</button>
        </form>
        <p className="login-link">Already have an account? <a href="/login">Login</a></p>
      </div>
    </div>
  );
}

export default Register;