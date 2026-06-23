import React, { useState } from "react";

function Tabs() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100">
      <div className="w-full max-w-lg bg-white p-6 rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-6">
          Tabs Component
        </h1>

        <div className="flex justify-center gap-2 mb-6">
          <button
            onClick={() => setActiveTab("home")}
            className={`px-4 py-2 rounded ${
              activeTab === "home"
                ? "bg-blue-500 text-white"
                : "bg-gray-200"
            }`}
          >
            Home
          </button>

          <button
            onClick={() => setActiveTab("about")}
            className={`px-4 py-2 rounded ${
              activeTab === "about"
                ? "bg-blue-500 text-white"
                : "bg-gray-200"
            }`}
          >
            About
          </button>

          <button
            onClick={() => setActiveTab("contact")}
            className={`px-4 py-2 rounded ${
              activeTab === "contact"
                ? "bg-blue-500 text-white"
                : "bg-gray-200"
            }`}
          >
            Contact
          </button>
        </div>

        <div className="border rounded p-4 min-h-[150px]">
          {activeTab === "home" && (
            <div>
              <h2 className="text-xl font-semibold">Home</h2>
              <p>Welcome to the Home page.</p>
            </div>
          )}

          {activeTab === "about" && (
            <div>
              <h2 className="text-xl font-semibold">About</h2>
              <p>This is the About section.</p>
            </div>
          )}

          {activeTab === "contact" && (
            <div>
              <h2 className="text-xl font-semibold">Contact</h2>
              <p>You can contact us here.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Tabs;