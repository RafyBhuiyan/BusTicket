import React, { useState } from "react";
import bgImage from "../assets/images.jpg"; 
const destinations = [
  "Dhaka",
  "Chittagong",
  "Sylhet",
  "Rajshahi",
  "Khulna",
  "Barisal",
  "Rangpur",
  "Mymensingh",
];

const Search = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle search logic here
    alert(`Searching buses from ${from} to ${to} on ${date}`);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4"
        style={{
              backgroundImage: `url(${bgImage})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
    >
      <h2 className="text-2xl font-bold text-blue-700 mb-6">Search Buses</h2>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-8 rounded-lg shadow-md flex flex-col gap-6 w-full max-w-md"
      >
        <div>
          <label className="block text-gray-700 mb-2">From</label>
          <select
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            required
          >
            <option value="">Select origin</option>
            {destinations.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-gray-700 mb-2">To</label>
          <select
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            required
          >
            <option value="">Select destination</option>
            {destinations.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-gray-700 mb-2">Date</label>
          <input
            type="date"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow transition duration-200 text-lg"
        >
          Search
        </button>
      </form>
    </div>
  );
};

export default Search;