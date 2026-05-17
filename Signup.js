import React, { useState } from "react";

function Signup(){

const [formData,setFormData] = useState({
name:"",
email:"",
password:"",
role:"student"
});

const handleChange=(e)=>{
setFormData({...formData,[e.target.name]:e.target.value});
};

const handleSubmit=(e)=>{
e.preventDefault();

fetch("http://localhost:5000/register",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(formData)
})
.then(res=>res.json())
.then(data=>{
alert("User Registered");
});

};

return(

<div style={{textAlign:"center",marginTop:"100px"}}>

<h2>Signup</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="name"
placeholder="Name"
onChange={handleChange}
/>

<br/><br/>

<input
type="email"
name="email"
placeholder="Email"
onChange={handleChange}
/>

<br/><br/>

<input
type="password"
name="password"
placeholder="Password"
onChange={handleChange}
/>

<br/><br/>

<select name="role" onChange={handleChange}>

<option value="student">Student</option>
<option value="mentor">Mentor</option>
<option value="hod">HOD</option>

</select>

<br/><br/>

<button type="submit">Signup</button>

</form>

</div>

);

}

export default Signup;