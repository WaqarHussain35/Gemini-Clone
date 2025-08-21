import { createContext, useContext, useState } from "react";
import main from "../config/config";
import Markdown from "react-markdown";

export const Context = createContext();
const Contextprovider = (props) => {
  const [input, setInput] = useState("");
  const [recentPrompt, setRecentPrompt] = useState("");
  const [prevPrompts, setPrevPrompts] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [loading, setLoading] = useState(false);
  const [resultData, setResultData] = useState("");

  const delayWordsRespone = (index, newWord) => {
    setTimeout(function () {
      setResultData((prev) => prev + newWord);
    }, 75 * index);
  };

  const newChat = () => {
    setLoading(false);
    setShowResult(false);
  };

  const onSent = async (uPrompt) => {
    setResultData("");
    setLoading(true);
    setShowResult(true);
    let response;
    if (uPrompt !== undefined) {
      response = await main(uPrompt);
      setPrevPrompts((prev) => [...prev, uPrompt]);
      setRecentPrompt(uPrompt);
    } else {
      setRecentPrompt(input);
      response = await main(input);
    }

    let responseArray = response.split("**");
    let newArray = "";
    for (let i = 0; i < responseArray.length; i++) {
      if (i === 0 || i % 2 !== 1) {
        newArray += responseArray[i];
      } else {
        newArray += `<b>${responseArray[i]}</b>`;
      }
    }
    let newArray2 = newArray.split("*").join("</br>");
    let newResponse2 = newArray2.split(" ");
    for (let i = 0; i < newResponse2.length; i++) {
      const nextWord = newResponse2[i];
      delayWordsRespone(i, nextWord + " ");
    }
    setLoading(false);
    setInput("");
  };

  const contextValue = {
    onSent,
    prevPrompts,
    setPrevPrompts,
    recentPrompt,
    setRecentPrompt,
    loading,
    resultData,
    input,
    setInput,
    showResult,
    setShowResult,
    newChat,
  };
  return (
    <Context.Provider value={contextValue}>{props.children}</Context.Provider>
  );
};

export default Contextprovider;
