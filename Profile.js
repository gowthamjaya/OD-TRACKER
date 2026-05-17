import React, { useEffect, useState } from "react";

function Profile(){

const [profile,setProfile] = useState({
id:"",
name:"",
department:"",
mentor_id:"",
dob:"",
phone:"",
address:"",
mentor_name:"",
hod_name:""
});

const [mentors,setMentors] = useState([]);

const studentId = localStorage.getItem("studentId");


/* ===========================
   LOAD PROFILE
=========================== */

useEffect(()=>{

fetch(`http://localhost:5000/student-profile/${studentId}`)
.then(res=>res.json())
.then(data=>{

if(data.message){
alert(data.message);
}
else{
setProfile(data);
}

});

},[studentId]);


/* ===========================
   LOAD MENTORS WHEN DEPT CHANGES
=========================== */

useEffect(()=>{

if(profile.department){

fetch(`http://localhost:5000/mentors/${profile.department}`)
.then(res=>res.json())
.then(data=>{
setMentors(data);
});

}

},[profile.department]);


/* ===========================
   HANDLE INPUT CHANGE
=========================== */

const handleChange = (e)=>{

setProfile({
...profile,
[e.target.name]:e.target.value
});

};


/* ===========================
   UPDATE PROFILE
=========================== */

const handleUpdate = ()=>{

fetch("http://localhost:5000/update-profile",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

id:studentId,
name:profile.name,
department:profile.department,
mentor_id:profile.mentor_id,
dob:profile.dob,
phone:profile.phone,
address:profile.address

})

})
.then(res=>res.json())
.then(data=>{
alert(data.message);
});

};



return(

<div style={{textAlign:"center",marginTop:"50px"}}>

<h2>Student Profile</h2>

<br/>

<p><b>ID:</b> {profile.id}</p>

<br/>


<label>Name</label>
<br/>

<input
type="text"
name="name"
value={profile.name || ""}
onChange={handleChange}
/>

<br/><br/>


<label>Department</label>
<br/>

<input
type="text"
name="department"
value={profile.department || ""}
onChange={handleChange}
/>

<br/><br/>


<label>Mentor</label>
<br/>

<select
name="mentor_id"
value={profile.mentor_id || ""}
onChange={handleChange}
>

<option value="">Select Mentor</option>

{mentors.map((m)=>(
<option key={m.id} value={m.id}>
{m.name}
</option>
))}

</select>

<br/><br/>


<label>Date of Birth</label>
<br/>

<input
type="date"
name="dob"
value={profile.dob || ""}
onChange={handleChange}
/>

<br/><br/>


<label>Phone</label>
<br/>

<input
type="text"
name="phone"
value={profile.phone || ""}
onChange={handleChange}
/>

<br/><br/>


<label>Address</label>
<br/>

<textarea
name="address"
value={profile.address || ""}
onChange={handleChange}
/>

<br/><br/>


<p><b>HOD:</b> {profile.hod_name}</p>

<br/>

<button onClick={handleUpdate}>
Update Profile
</button>

</div>

);

}

export default Profile;