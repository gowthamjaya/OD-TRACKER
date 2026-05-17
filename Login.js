import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const navigate = useNavigate();

const handleSubmit = (e) => {

e.preventDefault();

fetch("http://localhost:5000/login", {
method: "POST",
headers: {
"Content-Type": "application/json"
},
body: JSON.stringify({
email: email,
password: password
})
})
.then(res => res.json())
.then(data => {

console.log(data);   // for debugging

alert(data.message);

if(data.message === "Login successful"){

const role = data.user.role;

if(role === "student"){
navigate("/dashboard");
}

else if(role === "mentor"){
navigate("/mentor-dashboard");
}

else if(role === "hod"){
navigate("/hod-dashboard");
}

}

})
.catch(error => {
console.error("Error:", error);
});

};

return (

<div style={{ textAlign:"center", marginTop:"100px" }}>

<h2>OD Tracker Login</h2>

<form onSubmit={handleSubmit}>

<input
type="email"
placeholder="Enter Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
required
/>

<br/><br/>

<input
type="password"
placeholder="Enter Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
required
/>

<br/><br/>

<button type="submit">
Login
</button>

</form>

<p style={{marginTop:"20px"}}>

New user? <Link to="/signup">Sign Up</Link>

</p>

</div>

);

}

export default Login;