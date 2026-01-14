import { useEffect } from "react"
import Footer from "../Footer"
import Navbar from "../Navbar"

const Marketplace = () => {

  useEffect(() => {
    const isLoggedIn = !!localStorage.getItem("apikey")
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
.section-title { font-weight:800; letter-spacing:0.5px; }

/* ===== CARD BASE ===== */
.card {
  background:#0a0a0a;
  border:1px solid #1f1f1f;
  border-radius:20px;
  transition:0.25s;
}

.card:hover {
  border-color:#fb923c;
  box-shadow:0 0 30px rgba(251,146,60,0.15);
  transform:translateY(-4px);
}

/* ===== HEADER CARD ===== */
.market-hero {
  background:
    radial-gradient(circle at top, rgba(255,255,255,0.05), transparent 60%),
    repeating-linear-gradient(
      to bottom,
      rgba(255,255,255,0.04) 0px,
      rgba(255,255,255,0.04) 1px,
      transparent 2px,
      transparent 6px
    ),
    #050505;
  border:1px solid #1f1f1f;
  box-shadow:0 0 60px rgba(251,146,60,0.1);
}

/* ===== TEXT ===== */
.gradient-title {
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

/* ===== BADGES ===== */
.badge {
  font-size:11px;
  padding:6px 10px;
  border-radius:50px;
}

.badge-live { background:#dc2626; }
.badge-win { background:#16a34a; }
.badge-verified { background:#2563eb; }

/* ===== PRODUCT IMAGE PLACEHOLDER ===== */
.product-img {
  height:180px;
  background:#020202;
  border:1px dashed #2a2a2a;
  border-radius:16px;
  display:flex;
  align-items:center;
  justify-content:center;
  font-size:13px;
  color:#6b7280;
}

/* ===== BUTTONS ===== */
.btn-orange {
  background:#fb923c;
  color:#000;
  border:none;
  font-weight:800;
  border-radius:50px;
  padding:12px;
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

/* ===== SELL CTA ===== */
.sell-card {
  background:
    radial-gradient(circle at top, rgba(251,146,60,0.15), transparent 60%),
    #050505;
  border:1px solid #fb923c;
  box-shadow:0 0 40px rgba(251,146,60,0.25);
}
`}</style>

      <div className="container" style={{ marginTop: "100px" }}>

        {/* HEADER */}
        <section className="section">
          <div className="card p-4 market-hero">
            <h1 className="gradient-title">
              🤖 ROBOT & ELECTRONICS MARKETPLACE
            </h1>

            <div style={{ width: 120, height: 3, background: "#fb923c", margin: "12px 0" }} />

            <p className="text-secondary" style={{ maxWidth: 700 }}>
              ⚡ Live auctions for <b>championship-winning robots</b> and direct purchase of
              <b> verified motors, sensors, servers, and robotics hardware</b>.
            </p>

            <div className="system-text mt-3">
              ▓▓▓ Secure Escrow • AI-Verified Sellers • Competition-Grade Hardware
            </div>
          </div>
        </section>


        {/* ===================== AUCTIONS FIRST ===================== */}
        <section className="section">
          <h3 className="section-title mb-4">🔥 Live Robot Auctions</h3>

          <div className="row g-4">
            {[
              { name: "IronClaw X", bid: "₹52,000", desc: "Combat Robot • 5kg" },
              { name: "ThunderBot Pro", bid: "₹21,500", desc: "Sumo Robot" },
              { name: "SkyRacer FPV", bid: "₹36,000", desc: "Drone Racing" },
            ].map((bot, i) => (
              <div className="col-md-4" key={i}>
                <div className="card p-3">
                  <div className="product-img mb-2">Robot Image</div>

                  <div className="mb-2">
                    <span className="badge badge-live me-2">LIVE</span>
                    <span className="badge badge-win me-2">🏆 Winner</span>
                    <span className="badge badge-verified">✔ Verified</span>
                  </div>

                  <h5>{bot.name}</h5>
                  <p className="text-secondary">{bot.desc}</p>

                  <h4>Current Bid: {bot.bid}</h4>

                  <button className="btn btn-orange w-100 mt-2">
                    Place Bid
                  </button>

                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ===================== OTHER PRODUCTS ===================== */}
        <section className="section">
          <h3 className="section-title mb-4">🛒 Seller Products & Components</h3>

          <div className="row g-4">
            {[
              { name: "High Torque DC Motor", price: "₹2,800", desc: "24V • 300RPM" },
              { name: "Raspberry Pi 5 Server Kit", price: "₹7,500", desc: "8GB RAM • Heatsink" },
              { name: "Lidar Sensor Module", price: "₹4,200", desc: "360° Scanning" },
              { name: "Robotics Power Supply", price: "₹1,900", desc: "12V • 10A" },
            ].map((item, i) => (
              <div className="col-md-3" key={i}>
                <div className="card p-3 h-100">
                  <div className="product-img mb-2">Product Image</div>

                  <span className="badge badge-verified mb-2">✔ Verified Seller</span>

                  <h6>{item.name}</h6>
                  <p className="text-secondary small">{item.desc}</p>

                  <h5>{item.price}</h5>

                  <button className="btn btn-outline-orange w-100 mt-auto">
                    Buy Now
                  </button>

                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SELL CTA */}
        <section className="section">
          <div className="card p-4 text-center sell-card">
            <h3 className="fw-bold">Sell Your Robot or Components</h3>
            <p className="text-secondary">
              Auction championship robots or sell verified electronics & gadgets.
            </p>
            <button className="btn btn-orange btn-lg">
              Become a Seller
            </button>
          </div>
        </section>

      </div>

      <Footer />
    </>
  )
}

export default Marketplace
