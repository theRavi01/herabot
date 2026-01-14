import { useParams, useSearchParams } from "react-router-dom"
import Navbar from "../Navbar"
import Footer from "../Footer"

const DUMMY_VIDEOS = [
  "https://www.w3schools.com/html/mov_bbb.mp4",
  "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
  "https://media.w3.org/2010/05/sintel/trailer.mp4"
]

const WatchBattle = () => {
  const { id } = useParams()
  const [params] = useSearchParams()

  let videoIndex = Number(params.get("v"))
  if (
    Number.isNaN(videoIndex) ||
    videoIndex < 0 ||
    videoIndex >= DUMMY_VIDEOS.length
  ) {
    videoIndex = 0
  }

  return (
    <>
      <Navbar />

      <style>{`
        body { background:#0b0f19; color:#eaeaf0; }

        .card {
          background:#020617;
          border:1px solid #1e293b;
          border-radius:18px;
        }

        .video-player {
          position:relative;
        }

        video {
          width:100%;
          height:420px;
          border-radius:18px;
          background:black;
        }

        .live-badge {
          position:absolute;
          top:12px;
          left:12px;
          background:#dc2626;
          padding:6px 14px;
          border-radius:20px;
          font-size:13px;
          z-index:2;
        }

        .viewer-count {
          position:absolute;
          top:12px;
          right:12px;
          background:#020617;
          border:1px solid #334155;
          padding:6px 12px;
          border-radius:20px;
          font-size:13px;
          z-index:2;
        }

        .chat-box {
          height:360px;
          overflow-y:auto;
          background:#020617;
          border:1px solid #334155;
          border-radius:18px;
          padding:12px;
        }

        .chat-input {
          background:#020617;
          border:1px solid #334155;
          color:#fff;
        }

        .score {
          font-size:32px;
          font-weight:bold;
        }

        .section {
          margin-top:40px;
        }
      `}</style>

      <div className="container" style={{ marginTop: 100 }}>

        {/* MAIN WATCH AREA */}
        <div className="row g-4">

          {/* VIDEO PLAYER */}
          <div className="col-lg-8">
            <div className="card p-3">
              <div className="video-player">
                <span className="live-badge">🔴 LIVE</span>
                <span className="viewer-count">👁 14,832 watching</span>

                <video
                  src={DUMMY_VIDEOS[videoIndex]}
                  controls
                  autoPlay
                  muted
                />
              </div>

              <h4 className="mt-3">
                National Robo War – Finals #{id}
              </h4>
              <p className="text-secondary">
                Combat Robots • Delhi Arena
              </p>

              {/* SCOREBOARD */}
              <div className="row text-center mt-3">
                <div className="col">
                  <div className="card p-3">
                    <h6>IronClaw X</h6>
                    <div className="score text-success">2</div>
                  </div>
                </div>
                <div className="col">
                  <div className="card p-3">
                    <h6>ThunderBot Pro</h6>
                    <div className="score text-danger">1</div>
                  </div>
                </div>
              </div>

              {/* ACTIONS */}
              <div className="d-flex gap-2 flex-wrap mt-4">
                <button className="btn btn-outline-light">👍 Like</button>
                <button className="btn btn-outline-light">🔔 Follow Team</button>
                <button className="btn btn-outline-light">📤 Share</button>
                <button className="btn btn-success">🛒 Buy Winner Robot</button>
              </div>
            </div>
          </div>

          {/* CHAT + ROBOT DETAILS */}
          <div className="col-lg-4">
            <div className="card p-3">
              <h5 className="fw-bold">💬 Live Chat</h5>
              <div className="chat-box my-3">
                <div><b>Ravi:</b> That hit was insane 🔥</div>
                <div><b>MechFan:</b> IronClaw dominating!</div>
                <div><b>DroneX:</b> Weapon control 💯</div>
              </div>
              <input
                className="form-control chat-input"
                placeholder="Type your message..."
              />
            </div>

            <div className="card p-3 mt-3">
              <h5 className="fw-bold">🤖 Robot Details</h5>
              <ul className="mt-2">
                <li>Weight: 5kg</li>
                <li>Weapon: Vertical Spinner</li>
                <li>Motors: 24V High Torque</li>
                <li>Championships Won: 2</li>
              </ul>
            </div>
          </div>
        </div>

        {/* EXTRA INFO */}
        <div className="row section g-4">
          <div className="col-md-4">
            <div className="card p-3">🏆 Winner gets ₹50,000 prize</div>
          </div>
          <div className="col-md-4">
            <div className="card p-3">🎓 Used by IIT Delhi Team</div>
          </div>
          <div className="col-md-4">
            <div className="card p-3">📊 Live Stats Powered by Sensors</div>
          </div>
        </div>

      </div>

      <Footer />
    </>
  )
}

export default WatchBattle
