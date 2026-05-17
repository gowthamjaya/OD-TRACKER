import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import ApplyOD from "./pages/ApplyOD";
import MentorDashboard from "./pages/MentorDashboard";
import HODDashboard from "./pages/HODDashboard";
import ODStatus from "./pages/ODStatus";
import Profile from "./pages/Profile";

function App() {

return (

<Router>

<Routes>

<Route path="/" element={<Login />} />

<Route path="/signup" element={<Signup />} />

<Route path="/dashboard" element={<Dashboard />} />

<Route path="/apply-od" element={<ApplyOD />} />

<Route path="/mentor-dashboard" element={<MentorDashboard />} />
<Route path="/hod-dashboard" element={<HODDashboard />} />
<Route path="/od-status" element={<ODStatus />} />
<Route path="/profile" element={<Profile />} />


</Routes>

</Router>

);

}

export default App;