import React, { useContext } from 'react'
import { userDataContext } from '../context/UserContext'

function Cards({image}) {
    const { serverUrl,
    userData,
    setUserData,
    frontendImage,
    setFrontendImage,
    backendImage,
    setBackendImage,
    selectedImage,
    setSelectedImage } = useContext(userDataContext)
    return (
        <div className={`w-[80px] sm:w-[140px] h-[140px] lg:h-[250px] bg-[#020220] border-2 border-[#0000ff66] rounded-2xl overflow-hidden hover:shadow-xl sm:hover:shadow-2xl hover:shadow-blue-950 cursor-pointer hover:border-3 hover:border-white object-cover ${selectedImage===image?"shadow-2xl shadow-blue-950 border-3 border-white": ""}`}
        onClick={()=>{
            setSelectedImage(image)
            setBackendImage(null)
            setFrontendImage(null)
        }}>
            <img src={image} className='h-full object-cover'/>
        </div>
    )
}

export default Cards
