const Footer = () => {
  return (
    <>
      <style>{`
.footer {
  background:#050505;
  border-top:1px solid #1f1f1f;
  color:#9ca3af;
  font-size:13px;
  letter-spacing:0.5px;
}

.footer span {
  color:#fb923c;
  font-weight:700;
}
`}</style>


      <footer className="footer text-center py-4">
        ▓▓▓ SYSTEM STATUS: <span>ONLINE</span> • HERABOTS ARENA © 2026 <br />
        Built for Robotics Warriors & Engineers ⚙️
      </footer>
    </>
  )
}

export default Footer
