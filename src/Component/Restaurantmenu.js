import { useState } from "react";
import Shimmer from "./Shimmer";
import { useParams } from "react-router-dom";
import useRestaurantmenu from "../utils/useRestaurantmenu";
import RestaurantCategory from "./RestaurantCategory";

const Restaurantmenu = () => {
  const { resId } = useParams();
  const [showIndex, setShowIndex] = useState(null);

  // Assumes your hook returns { resInfo, loading, error }
  const { resInfo, loading, error } = useRestaurantmenu(resId);

  if (loading) return <Shimmer />;
  if (error) return <div className="text-center my-10">Error: {error}</div>;
  if (!resInfo)
    return <div className="text-center my-10">Restaurant data not found.</div>;

  const cards = resInfo?.data?.cards || [];

  // ✅ Reliably find the restaurant info card
  const restaurantInfo =
    resInfo?.cards?.find(
      (c) =>
        c?.card?.card?.["@type"] ===
        "type.googleapis.com/swiggy.presentation.food.v2.Restaurant"
    )?.card?.card?.info || {};

  const { name, cuisines, costForTwoMessage } = restaurantInfo;

  // ✅ THIS IS THE FIX: Reliably find all menu categories
  const categories =
    cards
      .find((c) => c.groupedCard)
      ?.groupedCard?.cardGroupMap?.REGULAR?.cards?.filter(
        (c) =>
          c.card?.card?.["@type"] ===
            "type.googleapis.com/swiggy.presentation.food.v2.ItemCategory" ||
          c.card?.card?.["@type"] ===
            "type.googleapis.com/swiggy.presentation.food.v2.NestedItemCategory"
      ) || []; // <-- IMPORTANT: Fallback to an empty array to prevent errors

  return (
    <div className="mx-auto my-6 w-full max-w-3xl px-4">
      <div className="text-center mb-8">
        <h1 className="font-bold text-3xl">{name || "Restaurant Not Found"}</h1>
        <p className="font-semibold text-lg text-gray-600 mt-2">
          {cuisines?.join(", ") || "Cuisines not available"} -{" "}
          {costForTwoMessage || ""}
        </p>
      </div>

      <div>
        {/* Now, `categories` is guaranteed to be an array, so .map() is safe */}
        {categories.map((category, index) => (
          <RestaurantCategory
            key={category?.card?.card?.title || index}
            data={category?.card?.card}
            showItems={index === showIndex}
            setShowIndex={() =>
              setShowIndex(index === showIndex ? null : index)
            }
          />
        ))}
      </div>
    </div>
  );
};

export default Restaurantmenu;
