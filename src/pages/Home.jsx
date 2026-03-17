import React, { useContext, useRef, useState, useEffect } from "react";
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import userImage from "../assets/user.gif";
import aiImage from "../assets/ai.gif";
import { FaHamburger, FaCross, Fa500Px } from "react-icons/fa";

function Home() {
  const { serverUrl, userData, getGeminiRes } = useContext(userDataContext);
  const navigate = useNavigate();

  const [listening, setListening] = useState(false);
  const [userText, setUserText] = useState("");
  const [aiText, setAiText] = useState("");
  const recognitionRef = useRef(null);
  const [hamburger, setHamburger] = useState(false);
  const isSpeakingRef = useRef(false);

  const synth = window.speechSynthesis;

  const logout = async () => {
    try {
      await axios.post(
        `${serverUrl}/api/auth/logout`,
        {},
        { withCredentials: true },
      );
      navigate("/signin");
    } catch (error) {
      console.error(error);
      navigate("/signin");
    }
  };

  // ✅ START LISTENING
  const startRecognition = () => {
    if (!recognitionRef.current || isSpeakingRef.current) return;

    try {
      recognitionRef.current.start();
    } catch (error) {
      // ignore invalid state error
    }
  };

  // ✅ SPEAK FUNCTION
  const speak = (text) => {
    if (!text) return;

    isSpeakingRef.current = true;

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ur-PK";

    utterance.onend = () => {
      setAiText("");
      isSpeakingRef.current = false;
      startRecognition(); // restart after speaking
    };

    synth.speak(utterance);
  };

  // ✅ HANDLE COMMANDS
  const handleCommand = (data) => {
    if (!data) return;

    const { type, userInput, response } = data;

    speak(response);

    const query = encodeURIComponent(userInput || "");

    switch (type) {
      case "google_search":
        window.open(`https://www.google.com/search?q=${query}`, "_blank");
        break;

      case "youtube_search":
        window.open(
          `https://www.youtube.com/results?search_query=${query}`,
          "_blank",
        );
        break;

      case "weather":
        window.open(`https://www.google.com/search?q=weather`, "_blank");
        break;

      case "news":
        window.open(`https://news.google.com`, "_blank");
        break;

      case "open_youtube":
        window.open("https://www.youtube.com", "_blank");
        break;

      case "open_instagram":
        window.open("https://www.instagram.com", "_blank");
        break;

      case "open_facebook":
        window.open("https://www.facebook.com", "_blank");
        break;

      case "open_twitter":
        window.open("https://www.twitter.com", "_blank");
        break;

      case "open_linkedin":
        window.open("https://www.linkedin.com", "_blank");
        break;

      case "open_tiktok":
        window.open("https://www.tiktok.com", "_blank");
        break;

      case "calculate":
        window.open(`https://www.google.com/search?q=calculator`, "_blank");
        break;

      default:
        break;
    }
  };

  // ✅ MAIN EFFECT
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.log("Speech Recognition not supported");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false; // 🔥 important
    recognition.lang = "en-US";
    recognition.interimResults = false;

    recognitionRef.current = recognition;

    recognition.onstart = () => {
      setListening(true);
    };

    recognition.onend = () => {
      setListening(false);

      // restart only if not speaking
      if (!isSpeakingRef.current) {
        startRecognition();
      }
    };

    recognition.onerror = (event) => {
      if (event.error === "aborted") return;

      console.warn("Recognition error:", event.error);
      setListening(false);
    };

    recognition.onresult = async (event) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript.trim();
      const transcriptLower = transcript.toLowerCase();
      const assistantLower = userData?.assistantName?.toLowerCase();
      const assistantKey = assistantLower.slice(0, 3);
      
      if (assistantLower && transcriptLower.includes(assistantKey)) {
        
        setUserText(transcript);
        recognition.stop();

        const data = await getGeminiRes(transcript);
        handleCommand(data);
        setAiText(data.response);
       
        setUserText("");
      }
    };

    // start first time
    startRecognition();

    return () => {
      recognition.stop();
    };
  }, []);

  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-black to-[#030353] flex justify-center items-center flex-col p-[10px] sm:p-[20px] gap-[10px] sm:gap-[13px] overflow-hidden relative">
      <FaHamburger
        className="lg:hidden absolute w-[15px]  h-[25px] text-white cursor-pointer right-[30px] top-[30px] cursor-pointer"
        onClick={() => setHamburger(true)}
      />
      <div
        className={`absolute top-0 w-full h-full bg-[#00000070] backdrop-blur-lg flex flex-col gap-[10px] items-start ${hamburger ? "translate-x-0" : "translate-x-full"}`}
      >
        <FaCross
          className="absolute w-[15px]  h-[25px] text-white cursor-pointer right-[30px] top-[30px] cursor-pointer"
          onClick={() => setHamburger(false)}
        />
        <button
          className="min-w-[60px]  h-[30px] px-3 text-black font-semibold bg-white rounded-full text-[13px] mt-4 ml-2"
          onClick={logout}
        >
          LogOut
        </button>

        <button
          className="min-w-[140px]  h-[40px] px-4 text-black font-semibold bg-white rounded-full text-[13px] ml-2 "
          onClick={() => navigate("/customize")}
        >
          Customize Your Assistant
        </button>
        <div className="bg-gray-400 w-full h-[2px]"></div>
        <h1 className="text-white font-semibold ml-4  text-[19px]">History</h1>
        <div className="w-full h-[400px] overflow-y-auto gap-[20px] flex flex-col gap-[20px]">
          {userData.history?.map((his) => {
            <span className="text-[18px] text-gray-200 truncate mt-">
              {his}
            </span>;
          })}
        </div>
      </div>
      <button
        className="min-w-[60px] sm:min-w-[130px] h-[30px]  hidden lg:block sm:h-[40px] text-black font-semibold bg-white rounded-full text-[13px] sm:text-[15px] absolute top-[10px] sm:top-[20px] right-[10px] sm:right-[20px]"
        onClick={logout}
      >
        LogOut
      </button>

      <button
        className="min-w-[120px] sm:min-w-[200px] h-[30px] hidden lg:block sm:h-[40px] text-black font-semibold bg-white rounded-full text-[13px] sm:text-[15px] px-[10px] absolute top-[50px] sm:top-[80px] right-[10px] sm:right-[20px]"
        onClick={() => navigate("/customize")}
      >
        Customize Your Assistant
      </button>

      <div className="w-[250px] sm:w-[270px] h-[250px] sm:h-[370px] flex justify-center items-center overflow-hidden shadow-3xl">
        <img
          src={userData?.assistantImage}
          className="h-full object-cover rounded-4xl"
          alt="assistant"
        />
      </div>

      <h1 className="text-white">I'm {userData?.assistantName}</h1>
      {!aiText && (
        <img src={userImage} alt="img" className="w-[100px] sm:w-[200px]" />
      )}
      {aiText && (
        <img src={aiImage} alt="img" className="w-[100px] sm:w-[200px]" />
      )}
      <h1 className="text-white text-[14px] sm:text-[18px] font-semibold text-wrap">
        {userText ? userText : aiText ? aiText : null}
      </h1>
    </div>
  );
}

export default Home;
