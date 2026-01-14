import Footer from '../Footer'
import Navbar from '../Navbar'
import { Link } from "react-router-dom"

const Home = () => {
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

.section { margin-top:90px; }

/* ===== HERO (CodeRabbit Style) ===== */
.hero {
  background:
    radial-gradient(circle at top, rgba(255,255,255,0.06), transparent 55%),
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
  padding:70px 22px;
  text-align:center;
  position:relative;
  box-shadow:0 0 80px rgba(255,120,0,0.08);
}

.hero-title {
  font-size: clamp(2.4rem, 5vw, 3.4rem);
  font-weight:900;
  letter-spacing:1px;
  background: linear-gradient(90deg,#ffffff,#9ca3af);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
}

.system-text {
  font-size:12px;
  letter-spacing:2px;
  color:#fb923c;
}

/* ===== CTA ===== */
.cta-btn {
  background:#fb923c;
  border:none;
  color:#000;
  border-radius:50px;
  padding:14px 42px;
  font-weight:800;
  letter-spacing:1px;
  box-shadow:0 10px 30px rgba(251,146,60,0.35);
}

.cta-btn:hover {
  background:#ffb066;
  transform:translateY(-2px);
}

/* ===== MODULE CARDS ===== */
.module {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  border-radius:18px;
  padding:16px;
  height:100%;
  transition:0.25s;
}

.module:hover {
  transform: translateY(-6px);
  border-color:#fb923c;
  box-shadow:0 0 30px rgba(251,146,60,0.18);
}

/* ===== VIDEO ===== */
iframe {
  border-radius:14px;
  border:1px solid #1f1f1f;
}

/* ===== CORE ICON ===== */
.core {
  width:64px;
  height:64px;
  border-radius:50%;
  background: radial-gradient(circle,#fb923c,#020202 70%);
  border:2px solid #fb923c;
  display:flex;
  align-items:center;
  justify-content:center;
  margin:auto;
  box-shadow:0 0 18px rgba(251,146,60,0.6);
  font-size:26px;
}

/* ===== TEXT ===== */
.price { color:#fb923c; font-weight:700; }

.news {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  border-radius:16px;
  padding:18px;
}

/* ===== LINKS ===== */
.view-all {
  text-align:right;
  margin-top:12px;
}
.view-all a {
  color:#fb923c;
  font-size:14px;
  text-decoration:none;
}
.view-all a:hover {
  text-decoration:underline;
}
`}</style>


      <div className="container" style={{ marginTop: 110 }}>

        {/* ===== HERO ===== */}
        <section className="hero">
          <h1 className="hero-title">⚔️ HERABOTs ARENA</h1>
          <p className="text-secondary mt-3">
            The ultimate robotics war platform for battles, teams, and champions
          </p>

          <div className="system-text mt-3">
            ▓▓▓ SYSTEM ONLINE • ARENAS LIVE • TEAMS DEPLOYED
          </div>

<Link to="/register" className="btn cta-btn mt-4">
            ENTER THE ARENA
          </Link>
        </section>

        {/* ===== VIDEOS ===== */}
        <section className="section">
          <h3 className="fw-bold mb-3">📡 Live Battle Feeds</h3>
          <div className="row g-4">
            {['132538949', '914371129', '239200535', '441175582'].map((id, i) => (
              <div className="col-md-3" key={i}>
                <div className="module">
                  <iframe
                    src={`https://player.vimeo.com/video/${id}?autoplay=1&muted=1`}
                    width="100%"
                    height="170"
                    allow="autoplay; fullscreen"
                  />
                  <p className="mt-2 small">Battle Stream #{i + 1}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/watch">View all battle videos →</Link>
          </div>
        </section>

        {/* ===== MARKET ===== */}
        <section className="section">
          <h3 className="fw-bold mb-3">🛒 Champion Robots</h3>
          <div className="row g-4">
            {['IronClaw X', 'ThunderBot Pro', 'SkyRacer FPV', 'Titan Crusher'].map((r, i) => (
              <div className="col-md-3" key={i}>
                <div className="module text-center">
                  <div className="core mb-2">🤖</div>
                  <h6>{r}</h6>
                  <p className="price">₹ Competitive</p>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/marketplace">View all robots →</Link>
          </div>
        </section>

        {/* ===== TEAMS ===== */}
        <section className="section">
          <h3 className="fw-bold mb-3">🛡️ Elite Combat Teams</h3>
          <div className="row g-4">
            {['Team MechX', 'Robo Titans', 'AI Crushers', 'CyberBots'].map((t, i) => (
              <div className="col-md-3" key={i}>
                <div className="module text-center">
                  <div className="core mb-2">⚙️</div>
                  <h6>{t}</h6>
                  <p className="text-success">ACTIVE UNIT</p>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/teams">View all teams →</Link>
          </div>
        </section>

        {/* ===== EVENTS ===== */}
        <section className="section">
          <h3 className="fw-bold mb-3">📍 Battle Arenas</h3>
          <div className="row g-4">
            {['New Delhi', 'Bangalore', 'Mumbai'].map((c, i) => (
              <div className="col-md-4" key={i}>
                <div className="module">
                  <h6>Robotics War Event</h6>
                  <p className="text-secondary">{c}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/events">View all events →</Link>
          </div>
        </section>

        {/* ===== NEWS ===== */}
        <section className="section">
          <h3 className="fw-bold mb-3">🧠 Intel & Upgrades</h3>
          <div className="row g-4">
            {['Combat Bots', 'Drone Racing', 'AI Warfare'].map((n, i) => (
              <div className="col-md-4" key={i}>
                <div className="news">
                  <h6>{n}</h6>
                  <p className="text-secondary small">
                    Tactical updates from the robotics battlefield.
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="view-all">
            <Link to="/news">View all updates →</Link>
          </div>
        </section>

      </div>

      <Footer />
    </>
  )
}

export default Home
