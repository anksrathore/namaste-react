import { useState, useEffect } from "react";

const RestaurantMenu = () => {
const [resList, setResList] = useState([]);

useEffect(()=> {
    fetchResList();
},[]);


const fetchResList = async ()=> {
    const apiData = await fetch(
     "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.5925785&lng=73.7183639&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    )
    const json = await apiData.json();
    // console.log(json);
    setResList(json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants);
};

//Restaurant Object Destructuring

return (
    <div className="RestaurantMenu">
            {resList?.map((x)=> {
                const {id, name, costForTwo, areaName, cuisines} = x?.info;

                return(
            <div className="restaurant-card" key={id}>
                        <h1>{name}</h1>
                        <h2>{areaName}</h2>
                        <h3>{costForTwo}</h3>
                        {/* <h3>{cuisines.join(", ")}</h3> */}
                    </div>
                );
                
            })
            };
    </div>
);

};

     
 export default RestaurantMenu;