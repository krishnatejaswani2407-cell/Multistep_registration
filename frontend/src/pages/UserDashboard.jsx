import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UserDashboard() {

  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  if (role !== "USER") {
    return <h1>Access Denied</h1>;
  }

  const [events, setEvents] = useState([]);

  const fetchEvents = async () => {

    try {

      const response = await axios.get(
        "http://127.0.0.1:8000/events",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setEvents(response.data);

    } catch (error) {

      console.error(error);
      alert("Failed to Load Events");
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const logout = () => {

    localStorage.clear();
    navigate("/");
  };

  return (

    <div className="dashboard">

      <div className="navbar">

        <h2>User Dashboard</h2>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

      <div className="user-header">

        <h1 className="dashboard-title">
          Available Events
        </h1>

        <p className="event-count">
          Total Events Available : {events.length}
        </p>

      </div>

      <div className="card-container">

        {
          events.map((event) => (

            <div
              className="event-card"
              key={event.id}
            >

              <div className="event-icon">
                🎉
              </div>

              <h2>{event.title}</h2>

              <p>{event.description}</p>

              <div className="event-details">

                <h3>💰 ₹{event.price}</h3>

                <h3>🎫 {event.seats} Seats</h3>

                <h3>📅 {event.eventDate}</h3>

              </div>

              <button
                className="register-btn"
                onClick={() => navigate("/register")}
              >
                Register Now
              </button>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default UserDashboard;