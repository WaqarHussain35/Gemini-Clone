import React, { useContext, useEffect, useState } from "react";
import "./Main.css";
import { asset } from "../../assets";
import { Context } from "../../../Context/Context";
const Main = () => {
  // let intro = prompt("Your name?");
  const {
    onSent,
    input,
    setInput,
    resultData,
    loading,
    prevPrompts,
    recentPrompt,
    setRecentPrompt,
    showResult,
  } = useContext(Context);

  const [name, setName] = useState("[Waqar]");

  return (
    <div className="main">
      <div className="navbar">
        <p>{name}</p>
        <img src={asset.user_icon} alt="" />
      </div>

      <div className="main-container">
        {!showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Hello Dev.</span>
              </p>
              <p>Welcome! What can I do for you today?</p>
            </div>
            <div className="cards">
              <div className="card">
                <p>Suggest beautifull places to see on an upcoming road trip</p>
                <img src={asset.compass_icon} alt="" />
              </div>
              <div className="card">
                <p>Briefly summarize this concept: urban planning</p>
                <img src={asset.bulb_icon} alt="" />
              </div>
              <div className="card">
                <p>Improve team bonding activites for our week retreat</p>
                <img src={asset.message_icon} alt="" />
              </div>
              <div className="card">
                <p>Improve the readablity of the following code</p>
                <img src={asset.code_icon} alt="" />
              </div>
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              <img src={asset.user_icon} alt="" />
              <p>
                <span>Question:</span> {recentPrompt}
              </p>
            </div>
            <div className="result-data">
              <img src={asset.gemini_icon} alt="" />
              {loading ? (
                <div className="loader">
                  <hr />
                  <hr />
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
              )}
            </div>
          </div>
        )}

        <div className="main-bottom">
          <div className="search-box">
            <input
              type="text"
              placeholder="Ask Gemini"
              onChange={(e) => setInput(e.target.value)}
              name="query"
              id="ask-gemini"
              value={input}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  onSent(input);
                }
              }}
            />
            <div>
              <img src={asset.gallery_icon} alt="" />
              <img src={asset.mic_icon} alt="" />
              {input ? (
                <img
                  src={asset.send_icon}
                  alt=""
                  onClick={() => {
                    onSent(input);
                  }}
                />
              ) : null}
            </div>
          </div>
          <p className="bottom-info">
            Gemini may display inaccurate info, including about people, so
            double-check its responses. Pricacy & Gemini Apps.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Main;
