const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

/* ===========================
   TEST API
=========================== */

app.get("/", (req,res)=>{
res.send("OD Tracker Backend Running");
});


/* ===========================
   REGISTER USER
=========================== */

app.post("/register",(req,res)=>{

const {name,email,password,role} = req.body;

const sql =
"INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)";

db.query(sql,[name,email,password,role],(err,result)=>{

if(err){
console.log(err);
return res.send({message:"Registration failed"});
}

res.send({message:"User registered successfully"});

});

});


/* ===========================
   LOGIN
=========================== */

app.post("/login",(req,res)=>{

const {email,password} = req.body;

const sql =
"SELECT * FROM users WHERE email=? AND password=?";

db.query(sql,[email,password],(err,result)=>{

if(err){
return res.send({message:"Server error"});
}

if(result.length>0){

res.send({
message:"Login successful",
user:result[0]
});

}
else{
res.send({message:"Invalid email or password"});
}

});

});


/* ===========================
   APPLY OD
=========================== */

app.post("/apply-od",(req,res)=>{

const {
student_name,
department,
date,
venue,
event_name,
reason,
od_days
} = req.body;

const sql =
`INSERT INTO od_requests
(student_name,department,date,venue,event_name,reason,od_days,status)
VALUES (?,?,?,?,?,?,?,?)`;

db.query(sql,
[
student_name,
department,
date,
venue,
event_name,
reason,
od_days,
"Pending"
],
(err,result)=>{

if(err){
console.log(err);
return res.send({message:"Error submitting request"});
}

res.send({message:"OD Request Submitted"});

});

});




/* Get OD Requests of Logged-in Student */

app.get("/student-od/:name",(req,res)=>{

const name = req.params.name;

const sql = "SELECT * FROM od_requests WHERE student_name=?";

db.query(sql,[name],(err,result)=>{

if(err){
console.log(err);
return res.send(err);
}

res.send(result);

});

});


/* ===========================
   MENTOR APPROVE
=========================== */

app.post("/mentor-approve",(req,res)=>{

const {id,mentor_name,status} = req.body;

const sql =
"UPDATE od_requests SET status=?, mentor_name=? WHERE id=?";

db.query(sql,[status,mentor_name,id],(err,result)=>{

if(err){
console.log(err);
return res.send({message:"Error approving"});
}

res.send({message:"Approved by mentor"});

});

});


/* ===========================
   HOD FINAL APPROVE / REJECT
=========================== */

app.post("/update-status",(req,res)=>{

const {id,status} = req.body;

const sql =
"UPDATE od_requests SET status=? WHERE id=?";

db.query(sql,[status,id],(err,result)=>{

if(err){
console.log(err);
return res.send({message:"Error updating"});
}

res.send({message:"Status updated"});

});

});


/* ===========================
   GET STUDENT PROFILE
=========================== */

app.get("/student-profile/:id",(req,res)=>{

const id = req.params.id;

const sql = `
SELECT 
s.id,
s.name,
s.department,
s.mentor_id,
s.dob,
s.phone,
s.address,

m.name AS mentor_name,

h.name AS hod_name

FROM users s

LEFT JOIN users m
ON s.mentor_id = m.id

LEFT JOIN users h
ON s.department = h.department AND h.role='hod'

WHERE s.id = ?
`;

db.query(sql,[id],(err,result)=>{

if(err){
console.log(err);
return res.json({message:"Database error"});
}

if(result.length===0){
return res.json({message:"Student not found"});
}

res.json(result[0]);

});

});


/* ===========================
   GET MENTORS BY DEPARTMENT
=========================== */

app.get("/mentors/:dept",(req,res)=>{

const dept = req.params.dept;

const sql =
"SELECT id,name FROM users WHERE role='mentor' AND department=?";

db.query(sql,[dept],(err,result)=>{

if(err){
console.log(err);
return res.json([]);
}

res.json(result);

});

});


/* ===========================
   UPDATE PROFILE
=========================== */

app.post("/update-profile",(req,res)=>{

const {
id,
name,
department,
mentor_id,
dob,
phone,
address
} = req.body;

const sql =
`UPDATE users 
SET name=?,department=?,mentor_id=?,dob=?,phone=?,address=? 
WHERE id=?`;

db.query(sql,
[name,department,mentor_id,dob,phone,address,id],
(err,result)=>{

if(err){
console.log(err);
return res.send({message:"Profile update failed"});
}

res.send({message:"Profile updated successfully"});

});

});


/* ===========================
   START SERVER
=========================== */

app.listen(5000,()=>{
console.log("Server running on port 5000");
});