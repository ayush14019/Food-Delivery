import { useContext } from "react";
import { CDN_URL } from "../utils/constants";
import UserContext from "../utils/UserContext";

const RestaurantCard = (props) => {
  const { resData } = props;
  console.log(resData);

  const {
    cloudinaryImageId,
    name,
    cuisines,
    avgRating,
    costForTwo,
    aggregatedDiscountInfoV3,
  } = resData?.info;

  // Extract discount info if available
  const discount =
    aggregatedDiscountInfoV3?.header ||
    aggregatedDiscountInfoV3?.subHeader ||
    "";

  return (
    <div
      data-testid="resCard"
      className="m-2 w-[280px] hover:scale-95 transition-transform duration-300 cursor-pointer"
    >
      {/* Image Container with Overlay */}
      <div className="relative h-[180px] rounded-2xl overflow-hidden">
        <img
          className="w-full h-full object-cover"
          alt="res-logo"
          src={CDN_URL + cloudinaryImageId}
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

        {/* Discount Badge */}
        {discount && (
          <div className="absolute bottom-3 left-3 text-white font-bold text-2xl tracking-tight">
            {discount}
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="px-3 py-3">
        {/* Restaurant Name */}
        <h3 className="font-bold text-lg text-gray-800 truncate mb-1">
          {name}
        </h3>

        {/* Rating and Delivery Time */}
        <div className="flex items-center gap-2 mb-1">
          <span className="flex items-center gap-1 text-sm font-semibold">
            <span className="text-green-600">⭐</span>
            <span>{avgRating}</span>
          </span>
          <span className="text-gray-400">•</span>
          <span className="text-sm font-semibold text-gray-700">
            {resData.info.sla.deliveryTime} mins
          </span>
        </div>

        {/* Cuisines */}
        <h4 className="text-sm text-gray-500 truncate">
          {cuisines.join(", ")}
        </h4>

        {/* Location */}
        <h4 className="text-sm text-gray-500 truncate">
          {resData.info.areaName}
        </h4>
      </div>
    </div>
  );
};

// Higher Order Component for Promoted Label
export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="relative">
        <div className="absolute top-2 left-2 bg-black text-white px-3 py-1 rounded-lg text-xs font-semibold z-10">
          Promoted
        </div>
        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard;