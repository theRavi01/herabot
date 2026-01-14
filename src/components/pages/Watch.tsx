import { useEffect, useState, useRef } from "react"
import { useNavigate } from "react-router-dom"
import Footer from "../Footer"
import Navbar from "../Navbar"

const categories = ["All", "Live", "Replays", "Shorts", "Tournaments"]

const Watch = () => {
  const [page, setPage] = useState(0)
  const [videos, setVideos] = useState<number[]>([])
  const [activeCategory, setActiveCategory] = useState("All")
  const loadingRef = useRef(false)
  const navigate = useNavigate()

  const isLoggedIn = !!localStorage.getItem("apikey")

  useEffect(() => {
    loadVideos()
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (
        window.innerHeight + window.scrollY >=
          document.body.offsetHeight - 200 &&
        !loadingRef.current
      ) {
        loadVideos()
      }
    }

    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const loadVideos = () => {
    loadingRef.current = true

    setVideos(prev => [
      ...prev,
      ...Array.from({ length: 8 }, (_, i) => page * 8 + i)
    ])

    setPage(prev => prev + 1)

    setTimeout(() => {
      loadingRef.current = false
    }, 300)
  }

  const openLive = (id: number) => {
    if (!isLoggedIn) {
      navigate("/login")
      return
    }

    const videoIndex = id % 3
    navigate(`/watch/live/${id}?v=${videoIndex}`)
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
          transition:.3s;
        }
        .card:hover { transform:translateY(-4px); }
        .video-thumb {
          height:220px;
          background:#020617;
          border:2px dashed #334155;
          border-radius:16px;
          position:relative;
          cursor:pointer;
        }
        .video-thumb.disabled {
          cursor:not-allowed;
          opacity:.4;
        }
        .badge-live {
          position:absolute;
          top:10px;
          left:10px;
          background:#dc2626;
          padding:4px 10px;
          border-radius:20px;
          font-size:12px;
        }
        .badge-category {
          position:absolute;
          top:10px;
          right:10px;
          background:#1e293b;
          padding:3px 8px;
          border-radius:12px;
          font-size:11px;
        }
        .category-pill {
          padding:6px 16px;
          border-radius:20px;
          cursor:pointer;
          background:#020617;
          border:1px solid #1e293b;
        }
        .category-pill.active {
          background:#2563eb;
          border-color:#2563eb;
        }
      `}</style>

      <div className="container" style={{ marginTop: 100 }}>
        <h1 className="fw-bold">Watch Robotics Battles</h1>
        <p className="text-secondary">Live • Replays • Shorts</p>

        {/* Categories */}
        <div className="d-flex gap-2 mb-4 flex-wrap">
          {categories.map(cat => (
            <div
              key={cat}
              className={`category-pill ${
                activeCategory === cat ? "active" : ""
              }`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </div>
          ))}
        </div>

        <div className="row g-4">
          {videos.map(i => {
            const isLive = i % 5 === 0

            return (
              <div className="col-md-3" key={i}>
                <div className="card p-3">
                  <div
                    className={`video-thumb ${!isLive ? "disabled" : ""}`}
                    onClick={() => isLive && openLive(i)}
                  >
                    {isLive && (
                      <span className="badge-live">LIVE • 8.2K</span>
                    )}
                    <span className="badge-category">Battle</span>
                  </div>

                  <h6 className="mt-2">Robot Battle #{i + 1}</h6>
                  <small className="text-secondary">
                    Team IronClaw • Delhi
                  </small>

                  {!isLoggedIn && (
                    <div className="text-warning mt-1" style={{ fontSize: 12 }}>
                      Login required to watch
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <Footer />
    </>
  )
}

export default Watch
