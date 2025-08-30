import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-2 ">
      <p className=" text-xs lg:text-lg leading-tight lg:leading-relaxed font-[font1] absolute lg:w-[17vw] w-64 right-0 lg:right-20 bottom-40 lg:bottom-72  ">
        &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Notre curiosité nourrit notre
        créativité. On reste humbles et on dit non aux gros egos, même le vôtre.
        Une marque est vivante. Elle a des valeurs, une personnalité, une
        histoire. Si on oublie ça, on peut faire de bons chiffres à court terme,
        mais on la tue à long terme. C’est pour ça qu’on s’engage à donner de la
        perspective, pour bâtir des marques influentes.
      </p>
      <div className="lg:border-3 border-2  hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-44 flex items-center px-2 pt-1 lg:px-14 border-white rounded-full uppercase">
        <Link className="text-[4vw] lg:mt-6 " to={"/projects"}>
          Projects
        </Link>
      </div>
      <div className="lg:border-3 border-2   hover:border-[#D3FD50] hover:text-[#D3FD50] lg:h-44 flex items-center px-2 pt-1 lg:px-14 border-white rounded-full uppercase">
        <Link className="text-[4vw] lg:mt-6 " to={"/agency"}>
          Agency
        </Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
