import { Routes, Route } from "react-router-dom"
import Home from "./components/pages/Home"
import Register from "./components/pages/auth/Register"
import Watch from "./components/pages/Watch"
import WatchBattle from "./components/pages/WatchBattle"
import Login from "./components/pages/auth/Login"
import Forget from "./components/pages/auth/Forget"
import UserDashboard from "./components/pages/UserDashboard"
import RobotProfile from "./components/pages/RobotProfile"
import Marketplace from "./components/pages/MarketPlace"
import Teams from "./components/pages/Teams"

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<Register />} />
       <Route path="/login" element={<Login />} />
       <Route path="/forgot-password" element={<Forget />} />
          <Route path="/watch/live/:id" element={<WatchBattle />} />
      <Route path="/watch" element={<Watch />} />
      <Route path="/user_dashboard" element={<UserDashboard />} />
       <Route path="/robot_profile" element={<RobotProfile />} />
         <Route path="/marketplace" element={<Marketplace />} />
           <Route path="/teams" element={<Teams />} />
    </Routes>
  )
}

export default App
