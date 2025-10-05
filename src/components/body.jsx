import React, { useState, useEffect, useRef } from "react";
import Geminiinput from "./input";
function InfiniteScroller() {

  // Load more items when the observer sees the loaderRef


  return (
     <div className="main">
      <div className="bodycontainer">
        <div>
      <span className="msg">HELLO,<span className="name">SARTHAK</span></span>
      <h3 className="greet">How Can I Help You Today</h3></div>
    </div>
     <Geminiinput/>
    </div>
  );
}

export default InfiniteScroller;
