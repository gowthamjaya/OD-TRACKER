import React from "react";
import { useNavigate } from "react-router-dom";

function Dashboard(){

const navigate = useNavigate();

return(

<div>

{/* Top Bar */}
<div style={{
display:"flex",
justifyContent:"space-between",
padding:"20px"
}}>

<h2>OD Tracker</h2>

<button onClick={()=>navigate("/profile")}>
👤 Profile
</button>

</div>


{/* Main Dashboard */}
<div style={{textAlign:"center",marginTop:"80px"}}>

<h2>Student Dashboard</h2>

<br/>

<button onClick={()=>navigate("/apply-od")}>
Apply OD
</button>

<br/><br/>

<button onClick={()=>navigate("/od-status")}>
View OD Status
</button>

<br/><br/>

<button onClick={()=>navigate("/")}>
Logout
</button>

</div>

</div>

);

}

export default Dashboard;