import React, { useContext } from "react";
import ProjectCard from "../components/projects/ProjectCard";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";
import { NavColorContext } from "../context/NavContext";

const Projects = () => {
  const projects = [
    {
      image1:
        "https://tse2.mm.bing.net/th/id/OIP.l5HNt3XzeEOUEDFQN27odwHaE0?pid=Api&P=0&h=180",
      image2:
        "https://tse4.mm.bing.net/th/id/OIP.kVUm8yuWuijHXyzaQwTUaAHaGt?pid=Api&P=0&h=180",
    },
    {
      image1:
        "https://tse2.mm.bing.net/th/id/OIP.cBvZnZ3gfjRa-GmV3hQbhQHaEo?pid=Api&P=0&h=180",
      image2:
        "https://tse1.mm.bing.net/th/id/OIP.17Lo1opvdx8zl0xFG2pwHwHaFa?pid=Api&P=0&h=180",
    },
    {
      image1:
        "https://tse1.mm.bing.net/th/id/OIP.sQUDeSJWqv3jt9AZPQDIvgHaFj?pid=Api&P=0&h=180",
      image2:
        "https://tse3.mm.bing.net/th/id/OIP.5Z0A0OKL6VNpQUD1hXb7jwHaEK?pid=Api&P=0&h=180",
    },
  ];
    
  

  gsap.registerPlugin(ScrollTrigger);
  useGSAP(function () {
    gsap.from(".hero", {
      height: "100px",
      stagger: {
        amount: 0.4,
      },

      scrollTrigger: {
        trigger: ".lol",
       
        start: "top 100%",
        end: "top -150%",
        scrub: true,
      },
    });
  });
  return (
    <div className="p-2 lg:p-4 bg-white">
      <div className=" pt-[45vh] ">
        <h2 className="font-[font2] text-6xl lg:text-[9vw] text-black uppercase ">
          Projects
        </h2>
      </div>
      <div className="-lg:mt-10 lol">
        {projects.map(function (elem, idx) {
          return (
            <div key={idx} className="w-full hero lg:h-[850px] mb-4 flex lg:flex-row flex-col gap-2  lg:gap-4 ">
              <ProjectCard image1={elem.image1} image2={elem.image2} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Projects;
