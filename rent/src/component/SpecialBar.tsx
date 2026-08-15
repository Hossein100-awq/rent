import React from "react";
import SpecialCard from "./SecialCart";
import Link from "next/link";

const SpecialBar = () => {
  return (
    <div dir="rtl" className="flex flex-col my-10 w-full">
      <div className="flex items-center justify-between mb-6">
        <span className="text-xl font-bold">
          ملک های ویژه
        </span>

        <Link
          href="/special-properties"
          className="text-base font-bold text-blue-500"
        >
          مشاهده همه
        </Link>
      </div>

      <div>
        <SpecialCard />
      </div>
    </div>
  );
};

export default SpecialBar;