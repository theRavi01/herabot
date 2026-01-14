import { useEffect, useState } from "react"
import Footer from "../Footer"
import Navbar from "../Navbar"

const RobotProfile = () => {
  const [userName, setUserName] = useState("User")

  useEffect(() => {
    const name = localStorage.getItem("userName")
    if (name) setUserName(name)
  }, [])

  return (
    <>
      <Navbar />

      <style>{`
/* ===== GLOBAL ===== */
body {
  background:#020202;
  color:#e5e7eb;
  font-family: Inter, system-ui, sans-serif;
}

.card {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  border-radius:20px;
}

.section-gap { margin-top:90px; }

/* ===== ROBOT MEDIA ===== */
.robot-img {
  height:280px;
  background:#020202;
  border:1px solid #1f1f1f;
  border-radius:20px;
  overflow:hidden;
  box-shadow:0 0 40px rgba(251,146,60,0.15);
}

/* ===== BADGES ===== */
.badge-win {
  background:#fb923c;
  color:#000;
  padding:6px 12px;
  border-radius:50px;
  font-size:12px;
  font-weight:700;
}

/* ===== BUTTONS ===== */
.btn-orange {
  background:#fb923c;
  color:#000;
  border:none;
  border-radius:50px;
  font-weight:800;
  padding:12px 26px;
}

.btn-orange:hover {
  background:#ffb066;
}

.btn-outline-orange {
  border:1px solid #fb923c;
  color:#fb923c;
  background:transparent;
  border-radius:50px;
  font-weight:700;
  padding:12px 26px;
}

.btn-outline-orange:hover {
  background:#fb923c;
  color:#000;
}

/* ===== STATS ===== */
.stat-box {
  background:#050505;
  border:1px solid #1f1f1f;
  border-radius:16px;
  padding:18px;
  text-align:center;
  transition:0.25s;
}

.stat-box h4 {
  margin-top:8px;
  font-weight:900;
  color:#fb923c;
}

.stat-box:hover {
  transform:translateY(-4px);
  box-shadow:0 0 25px rgba(251,146,60,0.15);
}

/* ===== LIST ===== */
ul {
  padding-left:18px;
}
ul li {
  margin-bottom:6px;
  color:#d1d5db;
}

/* ===== ALERT ===== */
.alert-success {
  background:#051b11;
  border:1px solid #16a34a;
  color:#86efac;
}
`}</style>


      <div className="container" style={{ marginTop: "100px" }}>

        {/* HEADER */}
        <div className="row g-4 mb-4">
          <div className="col-md-5">
            <div className="robot-img d-flex align-items-center justify-content-center">
              <iframe
                title="robot-battle-video"
                src="https://player.vimeo.com/video/132538949?h=95e80c4c47&autoplay=1&muted=1"
                width="100%"
                height="100%"
                frameBorder={0}
                referrerPolicy="strict-origin-when-cross-origin"
                allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
                allowFullScreen
                style={{ borderRadius: "18px", objectFit: "cover" }}
              />
            </div>
          </div>

          <div className="col-md-7">
            <h1 className="fw-bold">IronClaw X</h1>
            <p className="text-secondary">Combat Robot • 30kg Class</p>
            <span className="badge-win">🏆 3x Champion</span>

            <div className="mt-4">
              <button className="btn btn-outline-orange me-2">
                Watch Battles
              </button>
              <button className="btn btn-orange">
                Buy Robot
              </button>
            </div>
          </div>
        </div>

        {/* STATS */}
        <div className="row g-3 mb-5">
          <div className="col-md-3">
            <div className="stat-box">⚔️ Wins<br /><h4>28</h4></div>
          </div>
          <div className="col-md-3">
            <div className="stat-box">🏟️ Matches<br /><h4>34</h4></div>
          </div>
          <div className="col-md-3">
            <div className="stat-box">💥 KO Rate<br /><h4>62%</h4></div>
          </div>
          <div className="col-md-3">
            <div className="stat-box">⭐ Rating<br /><h4>4.9</h4></div>
          </div>
        </div>

        {/* DETAILS */}
        <div className="row g-4">

          <div className="col-md-6">
            <div className="card p-3">
              <h5>Technical Specs</h5>
              <ul>
                <li>Weight: 30kg</li>
                <li>Weapon: Vertical Spinner</li>
                <li>Drive: 4WD</li>
                <li>Material: Hardox Steel</li>
                <li>Battery: 6S LiPo</li>
              </ul>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card p-3">
              <h5>Team Info</h5>
              <ul>
                <li>Team: MechX</li>
                <li>College: IIT Delhi</li>
                <li>Experience: 4 Years</li>
              </ul>
              <button className="btn btn-outline-orange">
                View Team Profile
              </button>

            </div>
          </div>

        </div>

        {/* SELL ELIGIBILITY */}
        <div className="alert alert-success mt-4">
          ✅ Eligible for Marketplace Selling (Minimum 1 Championship Won)
        </div>

      </div>

      <Footer />
    </>
  )
}

export default RobotProfile
