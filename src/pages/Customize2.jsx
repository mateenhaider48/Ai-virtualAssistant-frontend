import React, { useContext, useState } from "react";
import { userDataContext } from "../context/UserContext";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios"
function Customize2() {
  const {
    serverUrl,
    userData,
    frontendImage,
    backendImage,
    selectedImage,
    setUserData,
  } = useContext(userDataContext);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const handleAssistantImage = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      let formData = new FormData();
      formData.append("assistantName", name);
      if (backendImage) formData.append("assistantImage", backendImage);
      else formData.append("imageUrl", selectedImage);
      const result = await axios.post(
        `${serverUrl}/api/user/update-user`,
        formData,
        { withCredentials: true },
      );
      setUserData(result.data.data);
      setLoading(false);
      navigate("/")
    } catch (error) {
      console.log("This is error while customizing:",error.message);
    }
  };
  return (
    <div className="w-full h-[100vh] bg-gradient-to-t from-black to-[#030353] flex justify-center item-center flex-col p-[20px] relative">
      <FaArrowLeft className='absolute w-[15px] sm:w-[25px] g-15px] sm:h-[25px] text-white cursor-pointer left-[15px] sm:left-[30px] top-[10px] sm:top-[30px] cursor-pointer' onClick={()=>navigate("/")}/>
      <h1 className="text-white text-[20px] sm:text-[30px] text-center mb-[15px] sm:mb-[30px]">
        Enter your <span className="text-blue-200">Assistant Name</span>
      </h1>
      <form onSubmit={handleAssistantImage}>
        <input
          type="text"
          placeholder="eg.Shifra"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-[280px] sm:w-[600px] h-[40px] sm:h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[10px] sm:px-[20px] py-[5px] sm:py-[10px] rounded-full text-[14px] sm:text-[18px] sm:ml-[320px]"
        />
        {name && (
          <button
            type="submit"
            className="w-[200px] sm:w-[290px] h-[40px] sm:h-[60px] text-black font-semibold bg-white rounded-full text-[12px] sm:text-[19px] ml-[40px] sm:ml-[470px] mt-[20px] cursor-pointer"
            disabled={loading}
          >
            {!loading ? "Finally Create your Assistant" : "Loading..."}
          </button>
        )}
      </form>
    </div>
  );
}

export default Customize2;
