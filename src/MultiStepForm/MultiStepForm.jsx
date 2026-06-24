import React, { useState } from "react";

function MultiStepForm() {
  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    city: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const validateStep = () => {
    let newErrors = {};

    if (step === 1) {
      if (!formData.name.trim()) {
        newErrors.name = "Name is required";
      }

      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      }
    }

    if (step === 2) {
      if (!formData.age.trim()) {
        newErrors.age = "Age is required";
      }

      if (!formData.city.trim()) {
        newErrors.city = "City is required";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    alert("Form Submitted Successfully!");

    console.log(formData);

    setStep(4);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Multi-Step Form</h2>

      {/* STEP 1 */}
      {step === 1 && (
        <>
          <h3>Personal Details</h3>

          <input
            type="text"
            name="name"
            placeholder="Enter Name"
            value={formData.name}
            onChange={handleChange}
          />

          <br />
          {errors.name && <p>{errors.name}</p>}

          <br />

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={formData.email}
            onChange={handleChange}
          />

          <br />
          {errors.email && <p>{errors.email}</p>}

          <br />

          <button onClick={nextStep}>Next</button>
        </>
      )}

      {/* STEP 2 */}
      {step === 2 && (
        <>
          <h3>Additional Details</h3>

          <input
            type="number"
            name="age"
            placeholder="Enter Age"
            value={formData.age}
            onChange={handleChange}
          />

          <br />
          {errors.age && <p>{errors.age}</p>}

          <br />

          <input
            type="text"
            name="city"
            placeholder="Enter City"
            value={formData.city}
            onChange={handleChange}
          />

          <br />
          {errors.city && <p>{errors.city}</p>}

          <br />

          <button onClick={prevStep}>Back</button>
          <button onClick={nextStep}>Next</button>
        </>
      )}

      {/* STEP 3 */}
      {step === 3 && (
        <>
          <h3>Review Details</h3>

          <p>
            <strong>Name:</strong> {formData.name}
          </p>

          <p>
            <strong>Email:</strong> {formData.email}
          </p>

          <p>
            <strong>Age:</strong> {formData.age}
          </p>

          <p>
            <strong>City:</strong> {formData.city}
          </p>

          <button onClick={prevStep}>Back</button>
          <button onClick={handleSubmit}>Submit</button>
        </>
      )}

      {/* STEP 4 */}
      {step === 4 && (
        <>
          <h2>🎉 Form Submitted Successfully!</h2>
        </>
      )}
    </div>
  );
}

export default MultiStepForm;