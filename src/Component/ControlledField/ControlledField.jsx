import React, { useState } from 'react';

const ControlledField = () => {

  const [name,setName] =useState('')
 
  const [email, setEmail] = useState('')
  // useState password declare
  const [password, setPassword] =useState('')

  const [error, setError] = useState('')
 

  const handleEmailChange =(e)=>{
    setEmail(e.target.value)
  }
  

  const handleNameChange = (e) => {
    setName(e.target.value)
  }





  const handlePasswordOnChange =(e)=>{
       console.log(e.target.value);
       setPassword(e.target.value);
       if(password.length< 6){
        setError("password must be 6 characters or longer");
       }
       else{
        setError('');
       }
  }
 
  const handleSubmit =(e)=>{
    e.preventDefault();
    // console.log("Submitted")
    console.log(name,email, password)
    if(password.length < 6){
      setError("password must be 6 characters needed");
    }
    else{
      setError('');
    }
  }

  return (
    <div>
      <form onSubmit={ handleSubmit }>
        
        <input type="text" onChange={handleNameChange} defaultValue={name} placeholder='Name' />
   


        <br />
        <input onChange={handleEmailChange} type="email" defaultValue={email} name="email"  placeholder='Email' required />

        <br />

        <input type="password" name=""  onChange={ handlePasswordOnChange } defaultValue={password} placeholder='Password' required/>
        <br />

        <input type="submit" value="Submitted" />

      </form>
      <p style={{color: 'red'}}>
        <small>{error}</small></p>
    </div>
  );
};

export default ControlledField;