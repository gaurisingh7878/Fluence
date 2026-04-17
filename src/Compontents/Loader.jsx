import React from "react";


import loaderBg from "../assets/0001.png";  // ⭐ background image import

const Loader = () => {
  return (
    <div 
      className="loader-wrapper"
      style={{ backgroundImage: `url(${loaderBg})` }} 
    >
      <div className="pyramid-loader">
        <div className="wrapper">
          <span className="side side1"></span>
          <span className="side side2"></span>
          <span className="side side3"></span>
          <span className="side side4"></span>
          <span className="shadow"></span>
        </div>
      </div>
    </div>
  );
};

export default Loader;
