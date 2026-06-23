import React, { useState } from "react";

function InputForm() {
  const [details, setDetails] = useState({
    name: "",
    email: "",
    about: "",
  });

  const [savedDetails, setSavedDetails] = useState(null);

  const handleChange = (evt) => {
    setDetails({
      ...details,
      [evt.target.name]: evt.target.value,
    });
  };

  const saveDetails = () => {
    localStorage.setItem("userDetails", JSON.stringify(details));
    alert("Details saved successfully!");
    setDetails({
        name:"",
        email:"",
        about:""
    })
  };

  const getDetails = () => {
    const storedData = localStorage.getItem("userDetails");

    if (storedData) {
      setSavedDetails(JSON.parse(storedData));
    } else {
      alert("No data found!");
    }
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen items-start justify-center gap-16 p-8 bg-gray-100">
      <div className="w-96">
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            saveDetails();
          }}
        >
          <input
            name="name"
            value={details.name}
            onChange={handleChange}
            type="text"
            placeholder="Enter Name"
            className="w-full border p-2 rounded"
          />

          <input
            name="email"
            value={details.email}
            onChange={handleChange}
            type="email"
            placeholder="Enter Email"
            className="w-full border p-2 rounded"
          />

          <textarea
            name="about"
            value={details.about}
            onChange={handleChange}
            placeholder="About yourself..."
            rows="5"
            className="w-full border p-2 rounded resize-none"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-700"
          >
            Save Details
          </button>

          <button
            type="button"
            onClick={getDetails}
            className="bg-green-500 text-white p-2 rounded hover:bg-green-700"
          >
            Get Details
          </button>
        </form>
      </div>

      <div className="w-96 bg-white p-4 rounded shadow">
        <h2 className="text-xl font-bold mb-4">Your Details</h2>

        {savedDetails ? (
          <>
            <p>
              <strong>Name:</strong> {savedDetails.name}
            </p>

            <p>
              <strong>Email:</strong> {savedDetails.email}
            </p>

            <p className="whitespace-pre-wrap break-words">
              <strong>About:</strong> {savedDetails.about}
            </p>
          </>
        ) : (
          <p>No details fetched yet.</p>
        )}
      </div>
    </div>
  );
}

export default InputForm;