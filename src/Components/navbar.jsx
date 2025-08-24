import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="bg-white shadow-md px-6 py-4 flex items-center justify-between">
    <Link to="/" className="text-2xl font-bold text-blue-700">
      BusTicket
    </Link>
    <div className="flex gap-4">
      <Link to="/login">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition duration-200">
          Login
        </button>
      </Link>
      <Link to="/register">
        <button className="bg-gray-200 hover:bg-gray-300 text-blue-700 px-4 py-2 rounded-lg font-semibold transition duration-200">
          Register
        </button>
      </Link>
    </div>
  </nav>
);

export default Navbar;