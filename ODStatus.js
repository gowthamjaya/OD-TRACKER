
import React, { useEffect, useState } from "react";

function ODStatus(){

const [requests,setRequests] = useState([]);

useEffect(()=>{

fetch("http://localhost:5000/od-requests")
.then(res=>res.json())
.then(data=>{
setRequests(data);
});

},[]);

return(

<div style={{textAlign:"center",marginTop:"50px"}}>

<h2>My OD Status</h2>

<table border="1" style={{margin:"auto"}}>

<thead>

<tr>
<th>Event</th>
<th>Date</th>
<th>Venue</th>
<th>OD Days</th>
<th>Mentor</th>
<th>Status</th>
</tr>

</thead>

<tbody>

{requests.map((req)=>(
<tr key={req.id}>

<td>{req.event_name}</td>
<td>{req.date}</td>
<td>{req.venue}</td>
<td>{req.od_days}</td>
<td>{req.mentor_name}</td>
<td>{req.status}</td>

</tr>
))}

</tbody>

</table>

</div>

);

}

export default ODStatus;

