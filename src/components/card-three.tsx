import { Link } from "react-router";
import { FaLongArrowAltRight } from "react-icons/fa";
import React from "react";
import { twMerge } from "tailwind-merge";

type Props = {
  heroTitle: string;
  colorName: string;
};

export const RecentPosts: React.FC<Props> = ({ heroTitle, colorName }) => {
  return (
    <div
      className={twMerge(
        "w-full flex justify-center items-center flex-col p-6",
        colorName
      )}
    >
      <div className="max-w-6xl w-full flex justify-between items-center px-6 text-3xl">
        <h1>{heroTitle}</h1>
        <div className="w-[200px] text-2xl">
          <Link to="#" className="flex justify-between items-center gap-2">
            Veja todos <FaLongArrowAltRight />
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto p-6">
        {[1, 2, 3].map((_, index) => (
          <div
            key={index}
            className="rounded-lg bg-black/40 overflow-hidden shadow-lg"
          >
            <div className="h-[200px] w-full">
              <img
                src="/tec2.jpg"
                alt="Travel"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex flex-col justify-end p-4 text-white flex-grow">
              <span className="text-sm">Travel — 17 Feb, 2024</span>
              <h2 className="text-lg font-bold">
                How to Travel Like a Local: Insider Tips
              </h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
