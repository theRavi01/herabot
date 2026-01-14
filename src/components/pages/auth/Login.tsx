import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"

const Login = () => {
  const navigate = useNavigate()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")
  const [loggedIn, setLoggedIn] = useState(false)

  const handleLogin = async () => {
    if (!email || !password) {
      setError("ACCESS DENIED: Credentials required")
      return
    }

    setLoading(true)
    setError("")

    try {
      const response = await fetch("http://localhost:6009/api/v1/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      if (!response.ok) throw new Error(`HTTP ${response.status}`)

      const data = await response.json()
      if (!data.result) throw new Error(data.message || "AUTH FAILURE")

      localStorage.setItem("apikey", data.apikey)
      localStorage.setItem("userName", data.userName)
      localStorage.setItem("userEmail", email)

      setLoggedIn(true)

      setTimeout(() => navigate("/"), 1200)
    } catch (err: any) {
      setError(err.message || "LOGIN FAILED")
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <style>{`
/* ===== GLOBAL ===== */
body {
  background:#020202;
  color:#e5e7eb;
  font-family: Inter, 'Segoe UI', system-ui, sans-serif;
}

/* ===== LOGIN TERMINAL ===== */
.terminal {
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
  padding:42px 32px;
  max-width:420px;
  margin:120px auto;
  text-align:center;
}

/* ===== CORE ICON ===== */
.core {
  width:90px;
  height:90px;
  border-radius:50%;
  background: radial-gradient(circle,#fb923c,#020202 70%);
  border:2px solid #fb923c;
  display:flex;
  align-items:center;
  justify-content:center;
  margin:0 auto 22px;
  font-size:36px;
  box-shadow:0 0 22px rgba(251,146,60,0.6);
}

/* ===== TEXT ===== */
.title {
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
  margin-bottom:22px;
}

/* ===== INPUTS ===== */
.input {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  color:#e5e7eb;
  border-radius:14px;
  padding:12px 14px;
}

.input:focus {
  border-color:#fb923c;
  box-shadow:none;
}

/* ===== BUTTON ===== */
.btn-login {
  background:#fb923c;
  color:#000;
  border:none;
  border-radius:50px;
  padding:12px;
  font-weight:800;
  letter-spacing:1px;
}

.btn-login:hover {
  background:#ffb066;
}

/* ===== ERROR ===== */
.error {
  color:#f87171;
  font-size:13px;
}

/* ===== PERSONAL INFO ===== */
.personal-info {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  border-radius:18px;
  padding:18px;
  margin-top:24px;
  text-align:left;
}

.info-label {
  font-size:11px;
  letter-spacing:1px;
  color:#9ca3af;
}

.info-value {
  font-weight:700;
  color:#fb923c;
}
`}</style>


      <div className="terminal">
        <div className="core">🤖</div>

        <h4 className="title">SECURE ACCESS</h4>
        <div className="status">AUTHORIZATION TERMINAL • ONLINE</div>


        {error && <p className="error">{error}</p>}

        {!loggedIn && (
          <>
            <input
              className="form-control input mb-3"
              placeholder="Operator Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="form-control input mb-4"
              placeholder="Access Code"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              className="btn-login w-100"
              onClick={handleLogin}
              disabled={loading}
            >
              {loading ? "AUTHORIZING..." : "ENTER ARENA"}
            </button>

            <p className="mt-3 small">
              New Operator?{" "}
              <Link to="/register" style={{ color: "#fb923c", fontWeight: 700 }}>
                SIGN UP
              </Link>

            </p>
          </>
        )}

        {/* ===== PERSONAL INFO (READ ONLY) ===== */}
        {loggedIn && (
          <div className="personal-info">
            <div className="mb-2">
              <div className="info-label">Operator Name</div>
              <div className="info-value">
                {localStorage.getItem("userName")}
              </div>
            </div>

            <div className="mb-2">
              <div className="info-label">Email</div>
              <div className="info-value">
                {localStorage.getItem("userEmail")}
              </div>
            </div>

            <div>
              <div className="info-label">Access Level</div>
              <div className="info-value">STANDARD OPERATOR</div>
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Login
