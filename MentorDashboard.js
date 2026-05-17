
import React, { useEffect, useState } from "react";

function MentorDashboard(){

const [requests,setRequests] = useState([]);

const mentorName = "Appu";

useEffect(()=>{

fetch("http://localhost:5000/od-requests")
.then(res=>res.json())
.then(data=>{
setRequests(data);
});

},[]);


const approveRequest=(id)=>{

fetch("http://localhost:5000/mentor-approve",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
id:id,
status:"Mentor Approved",
mentor_name:mentorName
})
})
.then(res=>res.json())
.then(data=>{
alert(data.message);
window.location.reload();
});

};


const rejectRequest=(id)=>{

fetch("http://localhost:5000/update-status",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
id:id,
status:"Rejected"
})
})
.then(res=>res.json())
.then(data=>{
alert(data.message);
window.location.reload();
});

};


return(

<div style={{textAlign:"center",marginTop:"50px"}}>

<h2>Mentor Dashboard</h2>

<table border="1" style={{margin:"auto"}}>

<thead>

<tr>
<th>Student</th>
<th>Department</th>
<th>Event</th>
<th>Date</th>
<th>Venue</th>
<th>OD Days</th>
<th>Status</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{requests.map((req)=>(
<tr key={req.id}>

<td>{req.student_name}</td>
<td>{req.department}</td>
<td>{req.event_name}</td>
<td>{req.date}</td>
<td>{req.venue}</td>
<td>{req.od_days}</td>
<td>{req.status}</td>

<td>

<button onClick={()=>approveRequest(req.id)}>
Approve
</button>

<br/><br/>

<button onClick={()=>rejectRequest(req.id)}>
Reject
</button>

</td>

</tr>
))}

</tbody>

</table>

</div>

);

}

export default MentorDashboard;

