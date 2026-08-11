import React from "react";
import { specialityData } from "../assets/assets";
import { Link } from "react-router-dom";

const SpecialityMenu = () => {
  return (
    <div
      id="speciality"
      className="flex flex-col items-center gap-4 py-16 text-[#262626]"
    >
      <h1 className="text-3xl font-medium">Find by Speciality</h1>

      <p className="sm:w-1/3 text-center text-sm text-gray-500">
        Simply browse through our extensive list of trusted doctors, schedule
        your appointment hassle-free.
      </p>

      <div className="flex sm:justify-center gap-5 pt-5 w-full overflow-x-auto scrollbar-hide px-4">
        {specialityData.map((item, index) => {
          const Icon = item.icon;

          return (
            <Link
              to={`/doctors/${item.speciality}`}
              onClick={() => scrollTo(0, 0)}
              key={index}
              className="group flex flex-col items-center flex-shrink-0 cursor-pointer"
            >
              {/* Icon Container */}
              <div
                className="
                                    w-20 h-20
                                    sm:w-24 sm:h-24
                                    rounded-full
                                    flex items-center justify-center
                                    bg-[#ECFDF5]
                                    border border-[#D1FAE5]
                                    group-hover:bg-[#047857]
                                    group-hover:shadow-lg
                                    group-hover:-translate-y-2
                                    transition-all duration-500
                                "
              >
                <Icon
                  size={38}
                  className="
                                        text-[#047857]
                                        group-hover:text-white
                                        transition-colors duration-500
                                    "
                />
              </div>

              {/* Speciality Name */}
              <p
                className="
                                    mt-3
                                    text-xs sm:text-sm
                                    font-medium
                                    text-gray-600
                                    group-hover:text-[#047857]
                                    transition-colors duration-300
                                    text-center
                                    max-w-[100px]
                                "
              >
                {item.speciality}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default SpecialityMenu;
