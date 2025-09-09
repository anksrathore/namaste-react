//Restaurant Card
import { LOGO_URL } from "../../utils/constants";

const RestaurantCard = (props) => {
  const  {resObj} = props;
  const {
    name,
    locality,
    cusines,
    areaName,
    costForTwo,
    cuisines
  } = resObj || {};
  
    return (
      <div className="res-card">
      <img className="res-logo" src={LOGO_URL+resObj?.info?.cloudinaryImageId}></img>
      <h3>{resObj?.info?.name}</h3>
      <h4>{resObj?.info?.locality}</h4>
      <h4>{resObj?.info?.areaName}</h4>
      <h4>{resObj?.info?.costForTwo} stars</h4>
      <h4>{resObj?.info?.cuisines?.join(", ")}</h4>
      </div>
    );
}

  export default RestaurantCard;
