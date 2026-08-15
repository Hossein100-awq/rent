import React from "react";
import ActionAreaCard from "./OutCartFavorite";

const Favorite = () => {
  return (
    <div className="flex flex-col my-10">
      <span className="font-bold text-xl mb-6">دسته بندی محبوب</span>
      <div>
        <ActionAreaCard />
      </div>
    </div>
  );
};

export default Favorite;