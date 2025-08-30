import React, { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/all";

const Agency = () => {
  gsap.registerPlugin(ScrollTrigger);
  const imageDivRef = useRef(null);
  const imageRef = useRef(null);
  const imageArray = [
    "https://tse2.mm.bing.net/th/id/OIP.l5HNt3XzeEOUEDFQN27odwHaE0?pid=Api&P=0&h=180",
    "https://tse4.mm.bing.net/th/id/OIP.kVUm8yuWuijHXyzaQwTUaAHaGt?pid=Api&P=0&h=180",
    "https://tse2.mm.bing.net/th/id/OIP.cBvZnZ3gfjRa-GmV3hQbhQHaEo?pid=Api&P=0&h=180",
    "https://tse1.mm.bing.net/th/id/OIP.17Lo1opvdx8zl0xFG2pwHwHaFa?pid=Api&P=0&h=180",
    "https://tse1.mm.bing.net/th/id/OIP.sQUDeSJWqv3jt9AZPQDIvgHaFj?pid=Api&P=0&h=180",
    "https://tse3.mm.bing.net/th/id/OIP.5Z0A0OKL6VNpQUD1hXb7jwHaEK?pid=Api&P=0&h=180",
    "https://tse2.mm.bing.net/th/id/OIP.l5HNt3XzeEOUEDFQN27odwHaE0?pid=Api&P=0&h=180",
    "https://tse4.mm.bing.net/th/id/OIP.kVUm8yuWuijHXyzaQwTUaAHaGt?pid=Api&P=0&h=180",
    "https://tse2.mm.bing.net/th/id/OIP.cBvZnZ3gfjRa-GmV3hQbhQHaEo?pid=Api&P=0&h=180",
    "https://tse1.mm.bing.net/th/id/OIP.17Lo1opvdx8zl0xFG2pwHwHaFa?pid=Api&P=0&h=180",
    "https://tse1.mm.bing.net/th/id/OIP.sQUDeSJWqv3jt9AZPQDIvgHaFj?pid=Api&P=0&h=180",
    "https://tse3.mm.bing.net/th/id/OIP.5Z0A0OKL6VNpQUD1hXb7jwHaEK?pid=Api&P=0&h=180",
  ];

  useGSAP(function () {
    gsap.to(imageDivRef.current, {
      scrollTrigger: {
        trigger: imageDivRef.current,

        start: "top 28%",
        end: "top -70%",
        scrub: true,
        pin: true,
        pinSpacing: true,
        pinReparent: true,
        pinType: "transform",
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: function (elem) {
          let imageIndex;
          if (elem.progress < 1) {
            imageIndex = Math.floor(elem.progress * imageArray.length);
          } else {
            imageIndex = imageArray.length - 1;
          }
          imageRef.current.src = imageArray[imageIndex];
        },
      },
    });
  });
  return (
    <div className="parent text-black bg-white">
      <div id="page1" className=" py-1">
        <div
          ref={imageDivRef}
          className=" absolute overflow-hidden lg:h-[20vw] h-[30vw] lg:w-[15vw] w-[25vw] rounded-xl lg:rounded-4xl  lg:top-40 top-80 left-[30vw]  "
        >
          <img
            ref={imageRef}
            className="h-full w-full object-cover"
            src="https://tse4.mm.bing.net/th/id/OIP.kVUm8yuWuijHXyzaQwTUaAHaGt?pid=Api&P=0&h=180"
            alt=""
          />
        </div>
        <div className=" relative font-[font2] ">
          <div className=" mt-[30vh] lg:mt-[55vh]">
            <h1 className="text-[17vw] text-center uppercase leading-[17vw] ">
              Soixan7e Douze
            </h1>
          </div>
          <div className="lg:pl-[40%] lg:mt-20 mt-30 p-3 ">
            <p className="lg:text-4xl leading-tight text-xl  ">
              &nbsp; &nbsp; &nbsp; &nbsp; &nbsp; Notre curiosité nourrit notre
              créativité. On reste humbles et on dit non aux gros egos, même le
              vôtre. Une marque est vivante. Elle a des valeurs, une
              personnalité, une histoire. Si on oublie ça, on peut faire de bons
              chiffres à court terme, mais on la tue à long terme. C’est pour ça
              qu’on s’engage à donner de la perspective, pour bâtir des marques
              influentes.
            </p>
          </div>
        </div>
      </div>
      <div id="page2" className=" h-screen"></div>
    </div>
  );
};

export default Agency;
