import { useState } from "react";
import "./App.css";

function App() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    mobileNumber: "",
    emailId: "",
    houseNumber: "",
    villageTownName: "",
    districtName: "",
    stateName: "",
    pincode: "",
    accountType: "",
    openingDeposit: "",
  });
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const saveData = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("/", {
        method: "Post",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const result = await response.json();
      console.log("Server Response:", result);
    } catch (error) {
      console.error("Error submitting form:", error);
    }
  };

  return (
    <div className="container-fluid">
      <div>
        <h4>Primary Details</h4>
      </div>
      <div>
        <div>
          <label>First Name</label>
          <input
            placeholder="Enter First Name"
            type="text"
            name="firstName"
            value={formData.firstName}
            onChange={handleChange}
          />
        </div>
        <br />
        <div>
          <label>Last Name</label>
          <input
            placeholder="Enter Last Name"
            type="text"
            name="lastName"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>
        <br />
        <div>
          <label>Enter Mobile Number</label>
          <input
            placeholder="Enter Mobile Number"
            type="text"
            name="mobileNumber"
            value={formData.mobileNumber}
            onChange={handleChange}
          />
        </div>
        <br />
        <div>
          <label>Enter Email Id</label>
          <input
            placeholder="Enter Email Id"
            type="text"
            name="emailId"
            value={formData.emailId}
            onChange={handleChange}
          />
        </div>
        <br />
      </div>
      <div>
        <h4>Address Details</h4>
      </div>
      <div>
        <div>
          <label>Enter House Number</label>
          <input
            placeholder="Enter House Number"
            type="text"
            name="houseNumber"
            value={formData.houseNumber}
            onChange={handleChange}
          />
        </div>
        <br />
        <div>
          <label>Enter Village / Town / City</label>
          <input
            placeholder="Enter the value"
            type="text"
            name="villageTownName"
            value={formData.villageTownName}
            onChange={handleChange}
          />
        </div>
        <br />
        <div>
          <label>Enter your district name</label>
          <input
            placeholder="Enter the value"
            type="text"
            name="districtName"
            value={formData.districtName}
            onChange={handleChange}
          />
        </div>
        <br />
        <div>
          <label>Enter State</label>
          <input
            placeholder="Enter the State"
            type="text"
            name="stateName"
            value={formData.stateName}
            onChange={handleChange}
          />
        </div>
        <br />
        <div>
          <label>Enter Pincode</label>
          <input
            placeholder="Enter the Pincode"
            type="text"
            name="pincode"
            value={formData.pincode}
            onChange={handleChange}
          />
        </div>
        <br />
      </div>
      <div>
        <h4>Account Configuration</h4>
      </div>
      <div>
        <div>
          <label>Select Account type</label>
          <input
            type="radio"
            name="accountType"
            value="Savings"
            onChange={handleChange}
          />
          <span className="radio-text m-right-8">Savings</span>
          <input
            type="radio"
            name="accountType"
            value="Current"
            onChange={handleChange}
          />
          <span className="radio-text">Current</span>
        </div>
        <br />
        <div>
          <label>Enter opening deposit amount</label>
          <input
            placeholder="Enter the Amount"
            type="text"
            name="openingDeposit"
            value={formData.openingDeposit}
            onChange={handleChange}
          />
        </div>
        <br />
      </div>
      <div>
        <div>
          <button className="btn-lg">Cancel</button>
        </div>
        <br />
        <div>
          <button className="btn-lg" onClick={saveData}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
