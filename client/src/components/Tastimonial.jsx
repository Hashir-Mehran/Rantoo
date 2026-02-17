import React from "react";
import Title from "./Title";
import { assets } from "../assets/data";

const Tastimonial = () => {
  return (
    <section className="max-padd-container py-16 xl:py-32">
      <Title
        title1={"What People Says"}
        title2={"Don't just take our words"}
        titleStyles={"mb-10"}
        para={
          "Hear what our users say about us. We're always looking for ways to improve. If you have a positive experience with us, leave a review."
        }
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <div className="bg-primary w-full space-y-4 p-3 rounded-md text-gray-500 text-sm ">
          <div className="flexBetween">
            <div className="flex gap-1">
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
            </div>
            <p>22 Jan 2025</p>
          </div>
          <p>
            “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna”
          </p>
          <div className="flex items-center gap-2">
            <img
              src={assets.user1}
              alt="userImg"
              className="h-8 w-8  rounded-full"
            />
            <p className="text-gray-800 font-medium ">Nimra Yameen</p>
          </div>
        </div>
        <div className="bg-primary w-full space-y-4 p-3 rounded-md text-gray-500 text-sm ">
          <div className="flexBetween">
            <div className="flex gap-1">
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
            </div>
            <p>22 Jan 2025</p>
          </div>
          <p>
            “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna”
          </p>
          <div className="flex items-center gap-2">
            <img
              src={assets.user2}
              alt="userImg"
              className="h-8 w-8  rounded-full"
            />
            <p className="text-gray-800 font-medium ">Husain Ahmad</p>
          </div>
        </div>
        <div className="bg-primary w-full space-y-4 p-3 rounded-md text-gray-500 text-sm ">
          <div className="flexBetween">
            <div className="flex gap-1">
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
              <img src={assets.star} alt="starImg" width={16} />
            </div>
            <p>22 Jan 2025</p>
          </div>
          <p>
            “Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
            eiusmod tempor incididunt ut labore et dolore magna”
          </p>
          <div className="flex items-center gap-2">
            <img
              src={assets.user3}
              alt="userImg"
              className="h-8 w-8  rounded-full"
            />
            <p className="text-gray-800 font-medium ">Rabia Batool</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Tastimonial;
