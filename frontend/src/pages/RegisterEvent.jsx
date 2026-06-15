import { useState } from "react";
import axios from "axios";

function RegisterEvent() {

  const [step, setStep] = useState(1);

  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    college: "",
    department: "",
    year: "",
    payment: ""
  });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const nextStep1 = async () => {

    if (
      formData.name.trim() === "" ||
      formData.phone.trim() === ""
    ) {

      alert("Please fill all fields");
      return;
    }

    try {

      console.log("Saving Step 1 to MongoDB...");

const response = await axios.post(
  "http://127.0.0.1:8000/session",
  {
    userId: 1,
    step: 1,
    data: `Name: ${formData.name}, Phone: ${formData.phone}`
  }
);

console.log("Step 1 Saved:", response.data);

    } catch (error) {

      console.error("Mongo Save Error", error);
    }

    setStep(2);
  };

  const nextStep2 = async () => {

    if (
      formData.email.trim() === "" ||
      formData.college.trim() === ""
    ) {

      alert("Please fill all fields");
      return;
    }

    try {

      console.log("Saving Step 2 to MongoDB...");

const response = await axios.post(
  "http://127.0.0.1:8000/session",
  {
    userId: 1,
    step: 2,
    data: `Email: ${formData.email}, College: ${formData.college}`
  }
);

console.log("Step 2 Saved:", response.data);

    } catch (error) {

      console.error("Mongo Save Error", error);
    }

    setStep(3);
  };

 const handleSubmit = async () => {

if (
formData.department.trim() === "" ||
formData.year.trim() === "" ||
formData.payment.trim() === ""
) {
alert("Please fill all fields");
return;
}

const token = localStorage.getItem("token");

if (!token) {
alert("Please Login First");
return;
}

try {


console.log("Saving Step 3 to MongoDB...");

const sessionResponse = await axios.post(
  "http://127.0.0.1:8000/session",
  {
    userId: 1,
    step: 3,
    data: `Department: ${formData.department}, Year: ${formData.year}, Payment: ${formData.payment}`
  }
);

console.log("Step 3 Saved:", sessionResponse.data);

const mongoResponse = await axios.post(
  "http://127.0.0.1:8081/mongo-registration",
  formData,
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

console.log("Mongo Registration Saved:", mongoResponse.data);

await axios.post(
  "http://127.0.0.1:8000/registration",
  formData,
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

setSuccess(true);

setFormData({
  name: "",
  phone: "",
  email: "",
  college: "",
  department: "",
  year: "",
  payment: ""
});

setStep(1);


} catch (error) {


console.error("Registration Error:", error);

if (error.response) {
  console.log("Status:", error.response.status);
  console.log("Data:", error.response.data);
}

alert("Registration Failed ❌");


}
};

  return (

    <div className="step-container">

      {success && (

        <div className="success-card">

          <h2>✅ Registration Successful</h2>

          <p>
            Thank you for registering.
            Your event registration has been saved successfully.
          </p>

        </div>
      )}

      <h1>Event Registration</h1>

      <div className="progress-bar">

        <div className={step >= 1 ? "circle active" : "circle"}>
          1
        </div>

        <div className="line"></div>

        <div className={step >= 2 ? "circle active" : "circle"}>
          2
        </div>

        <div className="line"></div>

        <div className={step >= 3 ? "circle active" : "circle"}>
          3
        </div>

      </div>

      {step === 1 && (

        <>

          <h2>👤 Personal Details</h2>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
          />

          <button onClick={nextStep1}>
            Next →
          </button>

        </>

      )}

      {step === 2 && (

        <>

          <h2>📧 Contact Details</h2>

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="text"
            name="college"
            placeholder="College Name"
            value={formData.college}
            onChange={handleChange}
          />

          <button onClick={nextStep2}>
            Next →
          </button>

        </>

      )}

      {step === 3 && (

        <>

          <h2>💳 Final Details</h2>

          <input
            type="text"
            name="department"
            placeholder="Department"
            value={formData.department}
            onChange={handleChange}
          />

          <input
            type="text"
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
          />

          <select
            name="payment"
            value={formData.payment}
            onChange={handleChange}
            className="payment-select"
          >

            <option value="">
              Select Payment Method
            </option>

            <option value="Card">Card</option>

            <option value="UPI">UPI</option>

            <option value="Cash">Cash</option>

            <option value="Net Banking">Net Banking</option>

          </select>

          <div className="summary-box">

            <h3>Registration Summary</h3>

            <p><b>Name:</b> {formData.name}</p>

            <p><b>Email:</b> {formData.email}</p>

            <p><b>Department:</b> {formData.department}</p>

            <p><b>Payment:</b> {formData.payment}</p>

          </div>

          <button onClick={handleSubmit}>
            Submit Registration
          </button>

        </>

      )}

    </div>
  );
}

export default RegisterEvent;