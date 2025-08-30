import React from "react";

const ProjectCard = (props) => {
  return (
    <>
      <div className="lg:w-1/2  group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full   ">
        <img
          className=" h-full w-full object-cover"
          src={props.image1}
          alt=""
        />
        <div className="opacity-0 group-hover:opacity-100 transition-all  absolute top-0 left-0 w-full h-full flex items-center justify-center   bg-black/10  ">
          <h2 className="uppercase text-5xl font-[font1] border-4 rounded-full  text-white pt-4 px-4  border-white ">
            View Project
          </h2>
        </div>
      </div>
      <div className="lg:w-1/2  group transition-all relative rounded-none hover:rounded-[70px] overflow-hidden h-full   ">
        <img
          className=" h-full w-full object-cover"
          src={props.image2}
          alt=""
        />
        <div className="opacity-0 group-hover:opacity-100 transition-all  absolute top-0 left-0 w-full h-full flex items-center justify-center   bg-black/10  ">
          <h2 className="uppercase text-5xl font-[font1] border-4 rounded-full  text-white pt-4 px-4  border-white ">
            View Project
          </h2>
        </div>
      </div>
    </>
  );
};

export default ProjectCard;
