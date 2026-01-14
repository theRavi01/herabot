import { useState, useEffect } from "react"
import { Link, useNavigate } from "react-router-dom"

const Navbar = () => {
  const [open, setOpen] = useState(false)
  const [userName, setUserName] = useState<string | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    setUserName(localStorage.getItem("userName"))
  }, [])

  const handleLogout = async () => {
    const token = localStorage.getItem("apikey")

    try {
      if (token) {
        await fetch("http://localhost:6009/api/v1/auth/logout", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        })
      }
    } catch (err) {
      console.error("Logout API failed:", err)
    } finally {
      localStorage.removeItem("apikey")
      localStorage.removeItem("userName")
      setUserName(null)
      navigate("/login")
    }
  }

  return (
    <>
      <style>{`
/* ===== NAVBAR BASE ===== */
.navbar {
  background:#050505;
  border-bottom:1px solid #1f1f1f;
  backdrop-filter: blur(8px);
}

/* ===== BRAND ===== */
.brand {
  font-weight:900;
  letter-spacing:1.5px;
  background: linear-gradient(90deg,#ffffff,#9ca3af);
  -webkit-background-clip:text;
  -webkit-text-fill-color:transparent;
}

/* ===== LINKS ===== */
.nav-link {
  color:#d1d5db !important;
  font-weight:600;
  position:relative;
  padding:6px 0;
}

.nav-link::after {
  content:"";
  position:absolute;
  left:0;
  bottom:-6px;
  width:0;
  height:2px;
  background:#fb923c;
  transition:0.25s;
}

.nav-link:hover::after {
  width:100%;
}

.nav-link:hover {
  color:#fb923c !important;
}

/* ===== CTA BUTTON ===== */
.nav-btn {
  background:#fb923c;
  color:#000;
  border:none;
  border-radius:50px;
  padding:8px 20px;
  font-weight:800;
  letter-spacing:1px;
}

.nav-btn:hover {
  background:#ffb066;
}

/* ===== DROPDOWN ===== */
.dropdown-menu {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  border-radius:14px;
  padding:6px;
}

.dropdown-item {
  color:#e5e7eb;
  border-radius:10px;
}

.dropdown-item:hover {
  background:#111;
  color:#fb923c;
}

/* ===== MOBILE FIX ===== */
.navbar-toggler {
  border:none;
}
`}</style>


      <nav className="navbar navbar-expand-lg navbar-dark fixed-top">
        <div className="container">
          <Link className="navbar-brand brand" to="/">
            ⚔️ HERABOTs
          </Link>

          <button
            className="navbar-toggler"
            onClick={() => setOpen(!open)}
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className={`navbar-collapse ${open ? "d-block" : "d-none"} d-lg-flex`}>
            <ul className="navbar-nav ms-auto align-items-lg-center mt-3 mt-lg-0">

              <li className="nav-item">
                <Link className="nav-link" to="/watch">Feeds</Link></li>
              <li className="nav-item"><a className="nav-link" href="#market">Marketplace</a></li>
              <li className="nav-item"><a className="nav-link" href="#leaderboard">Ranks</a></li>
              <li className="nav-item"><a className="nav-link" href="#events">Arenas</a></li>
              <li className="nav-item"><a className="nav-link" href="#news">Intel</a></li>

              {!userName ? (
                <li className="nav-item ms-lg-3">
                  <Link className="btn btn-danger nav-btn mt-2 mt-lg-0" to="/register">
                    ENTER ARENA
                  </Link>
                </li>
              ) : (
                <li className="nav-item dropdown ms-lg-3">
                  <button
                    className="nav-btn dropdown-toggle mt-2 mt-lg-0"
                    data-bs-toggle="dropdown"
                  >
                    🤖 {userName}
                  </button>

                  <ul className="dropdown-menu dropdown-menu-end">
                    <li>
                      <button
                        className="dropdown-item"
                        onClick={() => navigate("/user_dashboard")}
                      >
                        🧠 Command Center
                      </button>
                    </li>
                    <li>
                      <button
                        className="dropdown-item text-danger"
                        onClick={handleLogout}
                      >
                        🚪 Logout
                      </button>
                    </li>
                  </ul>
                </li>
              )}

            </ul>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar
