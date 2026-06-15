import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AdminDashboard() {

  const navigate = useNavigate();

  const role = localStorage.getItem("role");
  const token = localStorage.getItem("token");

  if (role !== "ADMIN") {
    return <h1>Access Denied</h1>;
  }

  const [events, setEvents] = useState([]);

  const [event, setEvent] = useState({
    title: "",
    description: "",
    price: "",
    seats: "",
    eventDate: ""
  });

  const [editId, setEditId] = useState(null);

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
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const addEvent = async () => {

    try {

      await axios.post(
        "http://127.0.0.1:8000/events",
        event,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Event Added Successfully");

      setEvent({
        title: "",
        description: "",
        price: "",
        seats: "",
        eventDate: ""
      });

      fetchEvents();

    } catch (error) {

      console.error(error);
      alert("Failed to Add Event");
    }
  };

  const updateEvent = async () => {

    try {

      await axios.put(
        `http://127.0.0.1:8000/events/${editId}`,
        event,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Event Updated Successfully");

      setEvent({
        title: "",
        description: "",
        price: "",
        seats: "",
        eventDate: ""
      });

      setEditId(null);

      fetchEvents();

    } catch (error) {

      console.error(error);
      alert("Update Failed");
    }
  };

  const deleteEvent = async (id) => {

    try {

      await axios.delete(
        `http://127.0.0.1:8000/events/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert("Event Deleted");

      fetchEvents();

    } catch (error) {

      console.error(error);
      alert("Delete Failed");
    }
  };

  const logout = () => {

    localStorage.clear();
    navigate("/");
  };

  return (

    <div className="dashboard">

      <div className="navbar">

        <h2>Admin Dashboard</h2>

        <button
          className="logout-btn"
          onClick={logout}
        >
          Logout
        </button>

      </div>

      <h1 className="dashboard-title">
        Event Management Dashboard
      </h1>

      <div className="admin-form">

        <h2>
          {editId ? "Edit Event" : "Add Event"}
        </h2>

        <input
          className="input-box"
          placeholder="Title"
          value={event.title}
          onChange={(e) =>
            setEvent({
              ...event,
              title: e.target.value
            })
          }
        />

        <input
          className="input-box"
          placeholder="Description"
          value={event.description}
          onChange={(e) =>
            setEvent({
              ...event,
              description: e.target.value
            })
          }
        />

        <input
          className="input-box"
          placeholder="Price"
          value={event.price}
          onChange={(e) =>
            setEvent({
              ...event,
              price: e.target.value
            })
          }
        />

        <input
          className="input-box"
          placeholder="Seats"
          value={event.seats}
          onChange={(e) =>
            setEvent({
              ...event,
              seats: e.target.value
            })
          }
        />

        <input
          className="input-box"
          type="date"
          value={event.eventDate}
          onChange={(e) =>
            setEvent({
              ...event,
              eventDate: e.target.value
            })
          }
        />

        <button
          className="btn"
          onClick={
            editId
              ? updateEvent
              : addEvent
          }
        >
          {editId
            ? "Update Event"
            : "Add Event"}
        </button>

      </div>

      <div className="card-container">

        {events.map((event) => (

          <div
            className="event-card"
            key={event.id}
          >

            <h2>🎉 {event.title}</h2>

            <p>{event.description}</p>

            <p>
              <strong>Price:</strong> ₹{event.price}
            </p>

            <p>
              <strong>Seats:</strong> {event.seats}
            </p>

            <p>
              <strong>Date:</strong> {event.eventDate}
            </p>

            <div className="event-actions">

              <button
  className="edit-btn"
  onClick={() => {
    setEvent({
      title: event.title,
      description: event.description,
      price: event.price,
      seats: event.seats,
      eventDate: event.eventDate
    });

    setEditId(event.id);
  }}
>
  Edit
</button>

<button
  className="delete-btn"
  onClick={() => deleteEvent(event.id)}
>
  Delete
</button>
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AdminDashboard;