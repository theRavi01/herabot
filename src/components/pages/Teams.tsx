import { useEffect, useState } from "react"
import Footer from "../Footer"
import Navbar from "../Navbar"

const Teams = () => {
  const [search, setSearch] = useState("")
  const [teams] = useState([
    { name: "Team MechX", wins: 3 },
    { name: "Robo Titans", wins: 5 },
    { name: "AI Crushers", wins: 2 },
    { name: "CyberBots", wins: 4 },
    { name: "Steel Warriors", wins: 1 },
    { name: "Quantum Bots", wins: 2 },
  ])

  const filteredTeams = teams.filter((team) =>
    team.name.toLowerCase().includes(search.toLowerCase())
  )

  useEffect(() => {
    const name = localStorage.getItem("userName")
  }, [])

  return (
    <>
      <Navbar />

      {/* INLINE CSS */}
      <style>{`
/* ===== GLOBAL ===== */
body {
  background:#020202;
  color:#e5e7eb;
  font-family: Inter, system-ui, sans-serif;
}

.section { margin-top:90px; }

/* ===== BANNER ===== */
.war-banner {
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
  padding:80px 22px;
  text-align:center;
  box-shadow:0 0 60px rgba(251,146,60,0.1);
}

/* ===== TITLES ===== */
.gradient-title {
  font-weight:900;
  letter-spacing:2px;
  background: linear-gradient(90deg,#ffffff,#9ca3af);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
}

.status {
  font-size:12px;
  letter-spacing:2px;
  color:#fb923c;
}

/* ===== SEARCH ===== */
.search-input {
  background:#050505;
  border:1px solid #1f1f1f;
  color:#e5e7eb;
  border-radius:16px;
  padding:14px;
}

.search-input:focus {
  outline:none;
  border-color:#fb923c;
  box-shadow:0 0 0 2px rgba(251,146,60,0.25);
}

.filter-btn {
  border-radius:50px;
  font-weight:800;
  padding:12px;
}

/* ===== TEAM CARDS ===== */
.team-card {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  border-radius:20px;
  padding:22px;
  height:100%;
  transition:0.25s;
}

.team-card:hover {
  transform:translateY(-6px);
  border-color:#fb923c;
  box-shadow:0 0 30px rgba(251,146,60,0.15);
}

/* ===== AVATAR ===== */
.robot-core {
  width:72px;
  height:72px;
  border-radius:50%;
  background: radial-gradient(circle,#fb923c,#020202 70%);
  border:2px solid #fb923c;
  display:flex;
  align-items:center;
  justify-content:center;
  margin:auto;
  font-size:28px;
  box-shadow:0 0 18px rgba(251,146,60,0.6);
}

/* ===== TEXT ===== */
.wins {
  color:#fb923c;
  font-weight:700;
}

/* ===== BUTTONS ===== */
.btn-orange {
  background:#fb923c;
  color:#000;
  border:none;
  border-radius:50px;
  font-weight:800;
  padding:10px;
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
}

.btn-outline-orange:hover {
  background:#fb923c;
  color:#000;
}
`}</style>


      {/* WAR BANNER */}
      <section className="container section">
        <div className="war-banner">
          <h1 className="gradient-title">
            ⚔️ ROBOT WAR TEAMS
          </h1>


          <p className="text-secondary mt-2">
            Elite robotics teams competing in high-intensity battle arenas
          </p>

          <div className="status mt-3">
            ▓▓▓ SYSTEM ONLINE • ARENA READY • TEAMS DEPLOYED
          </div>
        </div>
      </section>

      {/* SEARCH */}
      <section className="container mt-5">
        <div className="row g-2 align-items-center">
          <div className="col-md-8">
            <input
              className="form-control search-input"
              placeholder="Search combat units..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div className="col-md-4">
            <button className="btn btn-outline-orange w-100 filter-btn">
              Scan Database
            </button>

          </div>
        </div>
      </section>

      {/* TEAM GRID */}
      <section className="container section">
        <div className="row g-4">
          {filteredTeams.length ? (
            filteredTeams.map((team, i) => (
              <div className="col-md-3" key={i}>
                <div className="team-card text-center">
                  <div className="robot-core mb-3">🤖</div>

                  <h6 className="fw-bold">{team.name}</h6>

                  <p className="wins">
                    🏆 {team.wins} Battle Victories
                  </p>

                  <button className="btn btn-orange btn-sm w-100 mt-3">
                    Enter Arena
                  </button>

                </div>
              </div>
            ))
          ) : (
            <div className="col-12 text-center text-secondary">
              No combat units detected.
            </div>
          )}
        </div>
      </section>

      <Footer />
    </>
  )
}

export default Teams
