import React from 'react';
import {Link} from "react-router-dom";
import BannerImage from "../assets/homepage.jpeg";
import "../Styles/Home.css";

function Home() {
  return (
    <div className="home">
        <div className="headerContainer" style={{backgroundImage: `url(${BannerImage})`}}>
        <Link to="/umra-packages">
          <button>Check Umra Packages</button>
        </Link>
       </div>
       <div className="about-section">
        <h1>Haleema International</h1>
        <p>we are a team of professionals dedicated to providing excellent service.</p>
       </div>
    </div>
  )
}

export default Home
