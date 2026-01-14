import { useEffect, useState } from "react"
import Footer from "../Footer"
import Navbar from "../Navbar"
import { useNavigate } from "react-router-dom"

const UserDashboard = () => {
  const [userName, setUserName] = useState("Operator")
  const navigate = useNavigate()

  useEffect(() => {
    const name = localStorage.getItem("userName")
    if (name) setUserName(name)
  }, [])

  /* ---------- STATIC DATA ---------- */

  const personalInfo = {
    fullName: "Ravi Kumar",
    username: "@operator_ravi",
    email: "ravi.robotics@gmail.com",
    phone: "+91 98765 43210",
    location: "Bangalore, India",
    role: "Robotics Operator",
    bio: "Robotics enthusiast specializing in battle bots, AI vision, and embedded systems."
  }

  const education = {
    college: "Indian Institute of Robotics & AI",
    degree: "B.Tech – Robotics Engineering",
    year: "2022 – 2026",
    location: "Bangalore, India"
  }

  const skills = [
    "Robotics Design",
    "ROS",
    "Arduino / ESP32",
    "AI Vision",
    "Embedded Systems",
    "Battle Bot Mechanics"
  ]

  const certifications = [
    "ROS Developer – Udemy",
    "Industrial Robotics – Coursera",
    "AI for Robotics – IIT Madras"
  ]

  const achievements = [
    "🥇 National Robo War Champion 2025",
    "🥈 Sumo Bot League Runner-up",
    "🏆 Best Mechanical Design Award"
  ]

  const notifications = [
    "🚨 IronClaw X qualified for Nationals",
    "📩 Team MechX invited to RoboCon 2026",
    "📜 New rulebook released for Battle Bots"
  ]

  const recentActivities = [
    "Updated robot specs for ThunderBot Pro",
    "Registered for National Robo War 2026",
    "Added new team member to Robo Titans"
  ]

  return (
    <>
      <Navbar />

      <style>{`
/* ===== GLOBAL ===== */
body {
  background:#020202;
  color:#e5e7eb;
  font-family: Inter, 'Segoe UI', system-ui, sans-serif;
}

.section { margin-bottom:32px; }

/* ===== COMMAND HEADER ===== */
.command-header {
  background:
    radial-gradient(circle at top, rgba(255,255,255,0.06), transparent 60%),
    repeating-linear-gradient(
      to bottom,
      rgba(255,255,255,0.04) 0px,
      rgba(255,255,255,0.04) 1px,
      transparent 2px,
      transparent 6px
    ),
    #050505;
  border:1px solid #1f1f1f;
  border-radius:26px;
  padding:46px 22px;
  text-align:center;
}

.command-title {
  font-weight:900;
  letter-spacing:1.5px;
  background: linear-gradient(90deg,#ffffff,#9ca3af);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
}

.status {
  font-size:12px;
  letter-spacing:2px;
  color:#fb923c;
}

/* ===== STATS ===== */
.stat {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  border-radius:18px;
  padding:20px;
  text-align:center;
  transition:0.25s;
}

.stat:hover {
  transform: translateY(-6px);
  border-color:#fb923c;
}

.stat h4 {
  color:#fb923c;
  font-weight:800;
}

/* ===== MODULES ===== */
.module {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  border-radius:18px;
  padding:20px;
  height:100%;
}

.module h6 {
  font-weight:700;
  margin-bottom:12px;
}

/* ===== SKILLS ===== */
.badge-skill {
  background:#050505;
  border:1px solid #2a2a2a;
  border-radius:999px;
  padding:6px 14px;
  margin:4px;
  display:inline-block;
  font-size:13px;
  color:#fb923c;
}

/* ===== ACTION BUTTONS ===== */
.action-btn {
  background:#fb923c;
  color:#000;
  border:none;
  border-radius:50px;
  padding:12px 28px;
  font-weight:800;
  letter-spacing:1px;
}

.action-btn.secondary {
  background:transparent;
  color:#fb923c;
  border:1px solid #fb923c;
}

.action-btn:hover {
  background:#ffb066;
}
`}</style>


      <div className="container" style={{ marginTop: "110px" }}>

        {/* ===== COMMAND HEADER ===== */}
        <div className="command-header section">
          <h2 className="command-title">⚔️ OPERATOR COMMAND CENTER</h2>
          <p className="text-secondary mt-2">
            Welcome back, <strong>{userName}</strong>
          </p>
          <div className="status mt-2">
            ▓▓▓ SYSTEM ONLINE • ARENA READY • OPERATOR ACTIVE
          </div>
          <div className="status mt-2">
            INSTAGRAM • X • DISCORD
          </div>

        </div>

        {/* ===== PERSONAL INFO ===== */}
        <div className="module section">
          <h6>👤 Personal Information</h6>

          <p className="mb-1"><strong>Name:</strong> {personalInfo.fullName}</p>
          <p className="mb-1"><strong>Username:</strong> {personalInfo.username}</p>
          <p className="mb-1"><strong>Email:</strong> {personalInfo.email}</p>
          <p className="mb-1"><strong>Phone:</strong> {personalInfo.phone}</p>
          <p className="mb-1"><strong>Location:</strong> {personalInfo.location}</p>
          <p className="mb-1"><strong>Role:</strong> {personalInfo.role}</p>

          <p className="text-secondary mt-2">
            <strong>Bio:</strong> {personalInfo.bio}
          </p>
        </div>

        {/* ===== STATS ===== */}
        <div className="row g-4 section">
          {[
            { icon: "👥", label: "Teams", value: 2 },
            { icon: "🤖", label: "Robots", value: 5 },
            { icon: "🏆", label: "Wins", value: 6 },
            { icon: "⚡", label: "Power Rating", value: "4.8" },
          ].map((s, i) => (
            <div className="col-md-3" key={i}>
              <div className="stat">
                <div style={{ fontSize: "24px" }}>{s.icon}</div>
                <small className="text-secondary">{s.label}</small>
                <h4>{s.value}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* ===== PROFILE DATA ===== */}
        <div className="row g-4 section">
          <div className="col-md-6">
            <div className="module">
              <h6>🎓 Education</h6>
              <p className="mb-1 fw-bold">{education.degree}</p>
              <p className="text-secondary mb-1">{education.college}</p>
              <small className="text-secondary">
                {education.year} • {education.location}
              </small>
            </div>
          </div>

          <div className="col-md-6">
            <div className="module">
              <h6>🧠 Core Skill Modules</h6>
              <div>
                {skills.map((skill, i) => (
                  <span key={i} className="badge-skill">{skill}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ===== CERTS & ACHIEVEMENTS ===== */}
        <div className="row g-4 section">
          <div className="col-md-6">
            <div className="module">
              <h6>📜 Certifications</h6>
              <ul className="text-secondary">
                {certifications.map((c, i) => <li key={i}>{c}</li>)}
              </ul>
            </div>
          </div>

          <div className="col-md-6">
            <div className="module">
              <h6>🏅 Battle Achievements</h6>
              <ul>
                {achievements.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>
          </div>
        </div>

        {/* ===== ACTIVITY ===== */}
        <div className="row g-4 section">
          <div className="col-md-6">
            <div className="module">
              <h6>📊 Mission Log</h6>
              <ul className="text-secondary">
                {recentActivities.map((a, i) => <li key={i}>{a}</li>)}
              </ul>
            </div>
          </div>

          <div className="col-md-6">
            <div className="module">
              <h6>🔔 Battle Alerts</h6>
              <ul className="text-secondary">
                {notifications.map((n, i) => <li key={i}>{n}</li>)}
              </ul>
            </div>
          </div>
        </div>

        {/* ===== QUICK ACTIONS ===== */}
        <div className="text-center mb-5">
          <button className="action-btn me-2">
            CREATE TEAM
          </button>
          <button className="action-btn secondary me-2">
            REGISTER EVENT
          </button>
          <button
            className="action-btn secondary"
            onClick={() => navigate("/robot_profile")}
          >
            ROBOT PROFILE
          </button>

        </div>

      </div>

      <Footer />
    </>
  )
}

export default UserDashboard
