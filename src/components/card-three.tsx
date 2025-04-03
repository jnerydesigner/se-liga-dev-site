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
        "w-full h-[auto] flex justify-center items-center flex-col p-2",
        colorName
      )}
    >
      <div className=" w-6xl h-16 flex justify-between items-center px-6 text-3xl">
        <h1>{heroTitle}</h1>
        <div className="w-[200px] text-2xl">
          <Link
            to="#"
            className="flex justify-between items-center flex-row gap-2"
          >
            Veja todos <FaLongArrowAltRight />
          </Link>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-6 w-6xl mx-auto my-auto p-6 ">
        <div className="h-[380px] rounded-lg overflow-hidden">
          <div className="h-[100] w-full">
            <img
              src="/tec2.jpg"
              alt="Travel"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
            <span className="text-sm">Travel — 17 Feb, 2024</span>
            <h2 className="text-lg font-bold">
              How to Travel Like a Local: Insider Tips
            </h2>
          </div>
        </div>

        <div className="h-[380px] rounded-lg overflow-hidden">
          <div className="h-[100] w-full">
            <img
              src="/tec2.jpg"
              alt="Travel"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
            <span className="text-sm">Travel — 17 Feb, 2024</span>
            <h2 className="text-lg font-bold">
              How to Travel Like a Local: Insider Tips
            </h2>
          </div>
        </div>

        <div className="h-[380px] rounded-lg overflow-hidden">
          <div className="h-[100] w-full">
            <img
              src="/tec2.jpg"
              alt="Travel"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">
            <span className="text-sm">Travel — 17 Feb, 2024</span>
            <h2 className="text-lg font-bold">
              How to Travel Like a Local: Insider Tips
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};
