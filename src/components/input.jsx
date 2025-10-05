import React from "react";
import AddIcon from '@mui/icons-material/Add';
import TuneIcon from '@mui/icons-material/Tune';
import MicIcon from '@mui/icons-material/Mic';
const Geminiinput = () => {
    return (
        <div className="inputarea">
        <div className="inputbox">
            <div className="input">

                <p>Enter A Prompt For Gemini</p></div>
                <div className="tools">
                <div className="icons">
                    <span>< AddIcon className="add-icon"/></span>
                    <span><TuneIcon classroom ="tool-icon"/></span>
                </div>
                <div className="mic"><MicIcon /></div>
            </div>
        </div>
        </div>
    );
}
export default Geminiinput;