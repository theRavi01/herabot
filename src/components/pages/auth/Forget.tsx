import { Link } from "react-router-dom"

const Forget = () => {
  return (
    <>
      <style>{`
        body {
          background:#0b0f19;
          color:#e5e7eb;
          font-family:'Segoe UI', sans-serif;
        }
        .card {
          background:#020617;
          border:1px solid #1e293b;
          border-radius:18px;
          padding:2rem;
          max-width:400px;
          margin:auto;
          margin-top:120px;
        }
        .robot-icon {
          width:80px;
          height:80px;
          margin-bottom:20px;
          animation: float 2s infinite alternate;
        }
        @keyframes float {
          0% { transform: translateY(0); }
          100% { transform: translateY(-10px); }
        }
        .btn-login {
          border-radius:50px;
          padding:10px 30px;
          font-weight:bold;
        }
      `}</style>

      <div className="card text-center">
        <img
          src="https://cdn-icons-png.flaticon.com/512/2972/2972185.png"
          className="robot-icon mx-auto"
          alt="Robot"
        />

        <h3 className="mb-3">Welcome Back!</h3>
        <p>Enter your email or username to reset your password </p>

        <input
          type="text"
          className="form-control mb-2 bg-dark text-light border-secondary"
          placeholder="Username or Email"
        />

        <div className="d-flex justify-content-between align-items-center mb-2">

          <Link to="/forgot-password" className="text-success">
            Forgot Password?
          </Link>
        </div>

        <button className="btn btn-success btn-login w-100">
          Send Reset Link
        </button>

        <p className="mt-3">
          Don&apos;t have an account?{" "}
          <Link className="text-success" to="/register">
            Register
          </Link>
        </p>
      </div>
    </>
  )
}

export default Forget
