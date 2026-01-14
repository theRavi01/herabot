import { useState, type ChangeEvent } from "react"
import { Link } from "react-router-dom"

const Register = () => {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const [formData, setFormData] = useState({
    email: "",
    userName: "",
    password: "",
    dob: ""
  })

  const progress = (step / 4) * 100

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleRegister = async () => {
    setLoading(true)
    setError("")

    try {
      const payload = {
        ...formData,
        roleid: 1,
        dob: formData.dob ? new Date(formData.dob).toISOString() : null
      }

      const res = await fetch("http://localhost:6009/api/v1/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      })

      if (!res.ok) throw new Error(await res.text())
      setStep(4)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unexpected error")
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

/* ===== TERMINAL ===== */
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
  padding:44px 34px;
  max-width:480px;
  margin:120px auto;
  text-align:center;
  position:relative;
}

/* ===== CORE ===== */
.core {
  width:90px;
  height:90px;
  border-radius:50%;
  background: radial-gradient(circle,#fb923c,#020202 70%);
  border:2px solid #fb923c;
  display:flex;
  align-items:center;
  justify-content:center;
  margin:0 auto 20px;
  font-size:34px;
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

/* ===== PROGRESS ===== */
.progress {
  height:6px;
  background:#0a0a0a;
  border-radius:10px;
  overflow:hidden;
  border:1px solid #1f1f1f;
}

.progress-bar {
  background:#fb923c;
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
.btn-main {
  background:#fb923c;
  color:#000;
  border:none;
  border-radius:50px;
  padding:12px;
  font-weight:800;
  letter-spacing:1px;
}

.btn-main.secondary {
  background:transparent;
  color:#fb923c;
  border:1px solid #fb923c;
}

.btn-main:hover {
  background:#ffb066;
}

/* ===== ERROR ===== */
.error {
  color:#f87171;
  font-size:13px;
}
`}</style>


      <div className="terminal">
        <div className="core">🤖</div>

        <h4 className="title">OPERATOR ENLISTMENT</h4>
        <div className="status">
          ▓▓▓ REGISTRATION PROTOCOL ACTIVE
        </div>

        <div className="progress mb-4">
          <div className="progress-bar" style={{ width: `${progress}%` }} />
        </div>

        {error && <p className="error">{error}</p>}

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <h6>Phase 1: Contact Authentication</h6>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="form-control input mb-3"
              placeholder="Operator Email"
            />
           <button className="btn-main w-100" onClick={() => setStep(2)}>
              NEXT PHASE
            </button>

            <p className="mt-3 small">
              Already enlisted?{" "}
              <Link className="text-info" to="/login">Login</Link>
            </p>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <h6>Phase 2: Identity Setup</h6>
            <input
              name="userName"
              value={formData.userName}
              onChange={handleChange}
              className="form-control input mb-2"
              placeholder="Callsign"
            />
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="form-control input mb-3"
              placeholder="Access Code"
            />
            <button className="btn-main w-100" onClick={() => setStep(3)}>
              NEXT PHASE
            </button>

            <p className="mt-3 small">
              Already enlisted?{" "}
              <Link className="text-info" to="/login">Login</Link>
            </p>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <h6>Phase 3: Eligibility Verification</h6>
            <input
              type="date"
              name="dob"
              value={formData.dob}
              onChange={handleChange}
              className="form-control input mb-3"
            />
            <button className="btn-main w-100"
              onClick={handleRegister}
              disabled={loading}
            >
              {loading ? "ENLISTING..." : "COMPLETE ENLISTMENT"}
            </button>

            <p className="mt-3 small">
              Already enlisted?{" "}
              <Link className="text-info" to="/login">Login</Link>
            </p>
          </>
        )}

        {/* COMPLETE */}
        {step === 4 && (
          <>
            <h4 className="text-success">✔ ENLISTMENT COMPLETE</h4>
            <p className="text-secondary">
              Operator successfully added to the arena system.
            </p>
            <a href="/login" className="btn btn-outline-info btn-main w-100">
              ACCESS TERMINAL
            </a>
          </>
        )}
      </div>
    </>
  )
}

export default Register
