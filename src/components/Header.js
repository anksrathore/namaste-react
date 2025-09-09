import { useState } from "react";
import { CDN_URL } from "../../utils/constants";
import RestaurantCard from "./RestaurantCard";
import { Link } from "react-router";

//Header
 const Header = () => {

  const [button, SetButton] = useState("Login");
  console.log("Header Render");
  
  return (
 <div className="header">
  <div className="logo-container">
  <img className="logo" src={CDN_URL}></img>
 </div>
  <div className="nav-items">
    <ul>
      <li><Link to="/">Home</Link></li>
      <li><Link to="/about">About</Link></li>
      <li><Link to="/contact">Contact Us</Link></li>
      <li>Rate Us</li>
      <button className="login" onClick={
        () => {
          button==="Login" ? SetButton("Logout") : SetButton("Login");
        }
      }>{button}</button>
    </ul>
  </div>
 </div>
  );
 };

 export default Header;