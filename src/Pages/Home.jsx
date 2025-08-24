import React from "react";
import { Link } from "react-router-dom";
import bgImage from "../assets/images.jpg"; // Make sure image.jpg is in src/assets/

const Home = () => (
  <div
    className="flex flex-col items-center justify-center min-h-screen px-4"
    style={{
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    }}
  >
    <div className="bg-white bg-opacity-80 rounded-lg p-8 shadow-lg flex flex-col items-center">
      <h1 className="text-4xl font-bold text-blue-700 mb-4">Welcome to BusTicket!</h1>
      <p className="text-lg text-gray-700 mb-8 max-w-xl text-center">
        Book your bus tickets easily and securely. Find routes, compare prices, and reserve your seat in minutes.
      </p>
      <Link to="/search">
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-8 rounded-lg shadow transition duration-200 text-xl">
          Search Buses
        </button>
      </Link>
    </div>
  </div>
);

export default Home;