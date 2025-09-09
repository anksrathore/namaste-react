import RestaurantCard from "./RestaurantCard.js";
import { useState, useEffect } from "react";
import { Link } from "react-router";
import Shimmer from "./Shimmer.js";
import RestaurantMenu from "./RestaurantMenu.js";
// Body Component
const Body = () => {
const [listOfRestaurants, setListOfRestraunts] = useState([]);
const [search, SetSearch] = useState("");
const [filteredList, setFilteredList] =  useState([]);


useEffect(()=>{
  fetchData();
}, []);


const fetchData= async () => {
const data =  await fetch(
"https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.5925785&lng=73.7183639&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
const json = await data.json();
setListOfRestraunts(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
setFilteredList(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
};



return listOfRestaurants.length === 0 ? ( <Shimmer /> ) : 
 (
    <div className="body">
      <div className="filter">
         <div className="search-bar">
         <input type="text" className="search-box" value={search}
         onChange={(e)=> {
          SetSearch(e.target.value)
         }}
         ></input>
         <button className="search-button" onClick={
          () => {
            const filterlist2 = listOfRestaurants.filter(
              (res2) => res2.info.name.toLowerCase().includes(search.toLowerCase())
            );
              setFilteredList(filterlist2);
          }
         }>Search</button>
      </div>
        <button
          className="filter-btn"
          onClick={() => {
            const filteredList = listOfRestaurants.filter(
              (res) => res.rating > 4
            );
            setListOfRestraunts(filteredList);
          }}
        >
          Top Rated Restaurants
        </button>
      </div>


      <div className="res-container">
        {listOfRestaurants.map((x) => (
          <Link
          key={x?.info?.id}
          to= {"/restaurant/" + x.info.id}
          >
          <RestaurantCard  resObj={x} />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Body;
