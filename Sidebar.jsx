import React, { useContext, useState } from "react";
import "./Sidebar.css";
import { asset } from "../../assets";
import { Context } from "../../../Context/Context";

const Sidebar = () => {
  const [extended, setExtended] = useState(false);
  const { onSent, prevPrompts, setPrevPrompts, setRecentPrompt, newChat } =
    useContext(Context);
  const loadPrompt = async (uPrompt) => {
    setRecentPrompt(uPrompt);
    await onSent(uPrompt);
  };
  return (
    <div className="sidebar">
      <div className="top">
        <img
          className="menu"
          src={asset.menu_icon}
          alt=""
          onClick={() => setExtended((prev) => !prev)}
        />
        <div className="new-chat" onClick={() => newChat()}>
          <img src={asset.plus_icon} alt="" />
          {extended ? <p>New Chat</p> : null}
        </div>
        {extended ? (
          <div className="recent">
            <p className="recent-tittle">Recent</p>
            {prevPrompts.map((item, idx) => {
              return (
                <div
                  className="recent-entry"
                  onClick={() => loadPrompt(item)}
                  key={idx}
                >
                  <img src={asset.message_icon} alt="" />
                  <p>{item.slice(0, 18)}... </p>
                </div>
              );
            })}
          </div>
        ) : null}
      </div>
      <div className="bottom">
        <div className="bottom-item recent-entry">
          <img src={asset.question_icon} alt="" />
          {extended ? <p>Help</p> : null}
        </div>
        <div className="bottom-item recent-entry">
          <img src={asset.history_icon} alt="" />
          {extended ? <p>Activity</p> : null}
        </div>
        <div className="bottom-item recent-entry">
          <img src={asset.setting_icon} alt="" />
          {extended ? <p>Settings</p> : null}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
