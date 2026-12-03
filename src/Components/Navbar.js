import React, { useState } from "react";
import { Link } from "react-router-dom";
import ReorderIcon from "@mui/icons-material/Reorder";
import logo2 from "../assets/logoimage.jpeg";
import "../Styles/Navbar.css";

function Navbar() {
  const [openLinks, setOpenLinks] = useState(false);

  return (
    <div className="navbar">
      <div className="leftSide">
        <img src={logo2} alt="Haleema International logo" />
      </div>

      <div className="rightSide">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/umra-packages">Umra Packages</Link>
        <button onClick={() => setOpenLinks(!openLinks)} aria-label="Toggle menu">
          <ReorderIcon />
        </button>
      </div>

      {openLinks && (
        <div className="mobileLinks">
          <Link to="/" onClick={() => setOpenLinks(false)}>Home</Link>
          <Link to="/menu" onClick={() => setOpenLinks(false)}>Menu</Link>
          <Link to="/about" onClick={() => setOpenLinks(false)}>About</Link>
          <Link to="/contact" onClick={() => setOpenLinks(false)}>Contact</Link>
        </div>
      )}
    </div>
  );
}

export default Navbar;