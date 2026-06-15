import { useNavigate } from "react-router-dom";

function Home() {

  const navigate = useNavigate();

  return (

    <div className="home-container">

      <div className="home-card">

        <h1 className="home-title">
          Event Registration System
        </h1>

        <p className="home-subtitle">
          Welcome to the Event Management Portal
        </p>

        <div className="home-features">

          <div className="feature-card">
            ✓ JWT Authentication
          </div>

          <div className="feature-card">
            ✓ Event Management
          </div>

          <div className="feature-card">
            ✓ MongoDB Session Tracking
          </div>

          <div className="feature-card">
            ✓ Multi-Step Registration
          </div>

        </div>

        <div className="home-buttons">

          <button
            className="btn"
            onClick={() => navigate("/login")}
          >
            Login
          </button>

          <button
            className="btn"
            onClick={() => navigate("/signup")}
          >
            Signup
          </button>

        </div>

        <p className="tech-stack">
          React • FastAPI • Spring Boot • PostgreSQL • MongoDB • Node.js
        </p>

      </div>

    </div>
  );
}

export default Home;