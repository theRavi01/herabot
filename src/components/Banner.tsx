import { Link } from 'react-router-dom';

export default function Banner() {
  return (
    <div className="banner" style={{ background: '#161b2b', borderRadius: '18px', padding: '60px 20px', textAlign: 'center', marginBottom: '40px', position: 'relative', overflow: 'hidden' }}>
      <h1>Welcome to HaraBot</h1>
      <p>The ultimate platform for robotics competitions, learning, trading champion robots, and connecting with the community!</p>
      <Link to="/register" className="btn btn-success btn-cta">Join Now</Link>
    </div>
  );
}
