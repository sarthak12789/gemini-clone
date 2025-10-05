import React, { Component } from "react";
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';

const Header = () => {
    return (
        <div className="gemini">
            <div>
                <span>Gemini</span>
                <div className="model">
                <p>2.5 Flash</p>
                <ArrowDropDownIcon className="down"/></div>
            </div>
            <div className="rightcontent">
            <div className="upgrade"> <img className="logo" src="/glogo.png"></img>
            <span>Upgrade</span>
            </div>
            <a className="username" href="#">S</a>
            </div>
        </div>
    );
}

export default Header;
