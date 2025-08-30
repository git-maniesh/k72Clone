import React from "react";
import Video from "./Video";

const HomeHeroText = () => {
  return (
    <div className="font-[font1] mt-72 lg:mt-0 pt-5 text-center">
      <div className="lg:text-[9.5vw]  text-[12vw] justify-center uppercase flex items-center lg:leading-[8vw] leading-[10vw] ">
        L'étincelle{" "}
      </div>
      <div className="lg:text-[9.5vw]  text-[12vw] justify-center uppercase flex items-start  lg:leading-[8vw] leading-[10vw]">
        qui{" "}
        <div className="h-[7vw] rounded-full -mt-2 w-[16vw] overflow-hidden ">
          <Video />
        </div>
        génère
      </div>
      <div className="lg:text-[9.5vw]  text-[12vw] justify-center uppercase flex items-center lg:leading-[8vw] leading-[10vw]">
        la créativité
      </div>
    </div>
  );
};

export default HomeHeroText;
