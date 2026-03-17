import React, { useContext, useRef, useState } from "react";
import Cards from "../components/Cards";
import { FaUpload ,FaArrowLeft} from "react-icons/fa";
import image1 from "../assets/image1.jpg"
import image2 from "../assets/image2.jpg"
import image3 from "../assets/image3.jpg"
import image4 from "../assets/image4.jpg"
import image5 from "../assets/image5.jpg"
import image6 from "../assets/image6.jpg"
import image7 from "../assets/image7.jpg"
import { userDataContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";
function Customize() {
    const navigate = useNavigate()
    const { serverUrl,
    userData,
    setUserData,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage } = useContext(userDataContext)
    const InputImage = useRef()
    const handleImage = (e)=>{
        const file = e.target.files[0]
        setBackendImage(file)
        setFrontendImage(URL.createObjectURL(file))
    }
    
  return (
    <div className="w-full sm:h-[100vh] bg-gradient-to-t from-black to-[#030353] flex justify-center items-center flex-col p-[20px]">
       <FaArrowLeft className='absolute w-[15px] sm:w-[25px] g-15px] sm:h-[25px] text-white cursor-pointer left-[15px] sm:left-[30px] top-[10px] sm:top-[30px] cursor-pointer' onClick={()=>navigate("/")}/>
         <h1 className="text-white text-[20px] sm:text-[30px] text-center mb-[10px]">
          Select your <span className="text-blue-200">Assistant Image</span>
        </h1>
      <div className="w-[70%] sm:w-[90%] max-w-[600px] sm:max-w-[900px] sm:ml-[160px] flex justify-center items-center flex-wrap gap-[10px] sm:gap-[15px]">
        <Cards image={image1} />
        <Cards image={image2} />
        <Cards image={image3} />
        <Cards image={image4} />
        <Cards image={image5} />
        <Cards image={image6} />
        <Cards image={image7} />
        <div className={`w-[80px] sm:w-[140px] h-[140px] sm:h-[250px] bg-[#020220] border-2 border-[#0000ff66] rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-3 hover:border-white flex items-center justify-center ${selectedImage =="input"? "shadow-2xl shadow-blue-950 border-3 border-white": ""}`}
        onClick={()=>{
            InputImage.current.click()
            setSelectedImage("input")
            }}>
        {!frontendImage &&  <FaUpload className="text-white w-[15px] sm:w-[25px] h-[15px] sm:h-[25px]"/>}
        { frontendImage &&  <img src={frontendImage} className='h-full object-cover'/>}
        </div>
        <input type="file" accept="image/*" ref={InputImage} hidden onChange={handleImage}/>
      </div>
      {selectedImage && (<button  className="w-[70px] sm:w-[90px] h-[40px] sm:h-[220px] text-black font-semibold bg-white rounded-full text-[14px] sm:text-[19px] sm:ml-[170px] mt-[10px] sm:mt-[20px] cursor-pointer" onClick={()=>navigate("/customize2")}>Next</button>)
    }
      </div>
  );
}

export default Customize;
