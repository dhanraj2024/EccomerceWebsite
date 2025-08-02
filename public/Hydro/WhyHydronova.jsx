import React from "react";
import "./WhyHydronova.css"; // Link your CSS file here
// import img1 from "../assets/tomatoes.png";
// import img2 from "../assets/farm.png";
// import img3 from "../assets/plant.png";
// import img4 from "../assets/smile.png";

const WhyHydronova = () => {
  return (
    <div className="why-hydronova-container">
      <h2>
        Why <span className="green-text">Hydronova?</span>
      </h2>
      <p className="why-text">
        At Hydronova, every harvest is ensured to be pesticide-free and residue-free. 
        This is achieved by sourcing Non-GMO and high-quality seeds from all over the 
        world to deliver superior freshness, flavor, and nutrition to vegetables and fruits.
      </p>
      <p className="why-text">
        Water, an integral and essential part of the growth process, is extremely 
        hygienic and RO purified. At Hydronova, we ensure that water and the nutrients 
        through it are the only things the plant receives — supported by the care 
        and nurturing from our dedicated team.
      </p>

      {/* <div className="why-images">
        <img src={img1} alt="Tomatoes" />
        <img src={img2} alt="Farm setup" />
        <img src={img3} alt="Plants" />
        <img src={img4} alt="Smiling farmer" />
      </div> */}
    </div>
  );
};

export default WhyHydronova;
