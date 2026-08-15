import React from "react";
import TuneIcon from "@mui/icons-material/Tune";
import ShowSearch from "@/component/Search/CartSearch";
import SearchBar from "@/component/Search/SearchBar";


const page = () => {
  return (
    <div className="my-10">
      <div className="flex justify-between items-center">
        <div>2465 ملک پیدا شد</div>
        <div className="mb-5 flex gap-3">
          <span className="px-3 py-1.5 bg-gray-100 rounded-md">مرتب سازی جدیدترین</span>
          <span className="px-3 py-1.5 bg-blue-100 rounded-md">
            <TuneIcon className="ml-1" />
            فیلترها
          </span>
        </div>
      </div>
      <hr />
      <div className="grid grid-cols-12 mt-5">
        <div className="col-span-9"><ShowSearch /></div>
        <div className="col-span-3"><SearchBar /></div>
     
      </div>
    </div>
  );
};

export default page;
