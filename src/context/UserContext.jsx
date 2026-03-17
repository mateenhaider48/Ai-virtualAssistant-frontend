import React, { createContext, useEffect, useState } from "react";

export const userDataContext = createContext();
import axios from "axios"
function UserContext({ children }) {
  const serverUrl = "http://localhost:8000";
  const [userData, setUserData] = useState(null);
  const [frontendImage, setFrontendImage] = useState(null);
  const [backendImage, setBackendImage] = useState(null);
  const [selectedImage, setSelectedImage] = useState(null);
 
  const handleCurrentUser = async () => {
    try {
      const result = await axios.get(`${serverUrl}/api/user/get-user`, {
        withCredentials: true
      });
      setUserData(result.data.data);
    } catch (error) {
      console.log("This is error while fetching user data:", error.message);
    }
  };

  const getGeminiRes = async (command)=>{
  
    try {
      const result = await axios.post(`${serverUrl}/api/user/ask-to-assistant`,{command},{withCredentials:true})
     
      return result.data
    } catch (error) {
      console.log("This is error while get gemini response:",error.message)
      if(result.status == "400"){
        return "You hit your daily limit of gemini api key."
      }
    }
  }

   const value = {
    serverUrl,
    userData,
    setUserData,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage,
    getGeminiRes
  };
  useEffect(() => {
    handleCurrentUser();
  }, []);

  return (
      <userDataContext.Provider value={value}>
        {children}
      </userDataContext.Provider>
  );
}

export default UserContext;
