import React, { useState } from "react";

function ApplyOD(){

const [formData,setFormData] = useState({
student_name:"",
department:"",
mentor_name:"",
year:"",
date:"",
venue:"",
event_name:"",
reason:"",
od_days:"",
registration_proof:""
});

const handleChange=(e)=>{
setFormData({...formData,[e.target.name]:e.target.value});
};

const handleSubmit=(e)=>{
e.preventDefault();

fetch("http://localhost:5000/apply-od",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(formData)
})
.then(res=>res.json())
.then(data=>{
alert(data.message);
});

};

return(

<div style={{textAlign:"center",marginTop:"50px"}}>

<h2>Apply OD</h2>

<form onSubmit={handleSubmit}>

<input
type="text"
name="student_name"
placeholder="Student Name"
onChange={handleChange}
/>

<br/><br/>

<input
type="text"
name="department"
placeholder="Department"
onChange={handleChange}
/>

<br/><br/>

<input
type="text"
name="year"
placeholder="Year (ex: 3rd Year)"
onChange={handleChange}
/>

<br/><br/>

<input
type="date"
name="date"
onChange={handleChange}
/>

<br/><br/>

<input
type="text"
name="venue"
placeholder="Event Venue"
onChange={handleChange}
/>

<br/><br/>

<input
type="text"
name="event_name"
placeholder="Event / Workshop Name"
onChange={handleChange}
/>

<br/><br/>

<input
type="number"
name="od_days"
placeholder="Number of OD Days"
onChange={handleChange}
/>

<br/><br/>

<textarea
name="reason"
placeholder="Reason for OD"
onChange={handleChange}
/>

<br/><br/>

<input
type="text"
name="registration_proof"
placeholder="Registration Proof (Link/File name)"
onChange={handleChange}
/>

<br/><br/>

<button type="submit">
Submit OD Request
</button>

</form>

</div>

);

}

export default ApplyOD;