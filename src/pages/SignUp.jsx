import React, { useContext, useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import backgroundPick from "../assets/background.jpg";
import { Link } from "react-router-dom";
import { userDataContext } from "../context/UserContext";
import axios from "axios"
function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const {serverUrl, userData, setUserData} = useContext(userDataContext);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      let result = await axios.post(
        `${serverUrl}/api/auth/signup`,
        {
          name,
          email,
          password,
        },
        {  withCredentials: true},
      );

      setUserData(result.data);
      setLoading(false);
      setName("");
      setEmail("");
      setPassword("");
      Navigate(("/customize"))
    } catch (error) {
      console.log("This is error while registering:", error.message);
      setLoading(false);
      setErr(error.response.data.message);
      setUserData(null);
    }
  };
  return (
    <div
      className="w-full h-[105vh] sm:h-[100vh] bg-cover  flex justify-center item-center"
      style={{ backgroundImage: `url(${backgroundPick})` , objectFit:"cover"
    }}
    >
      <form
        onSubmit={handleSignUp}
        className="w-[80%] sm:w-[40%] h-[350px] sm:h-[500px] max-w-[400px] sm:max-w-[500px] bg-[#00000062] backdrop-blur shadow-lg shadow-black flex flex-col item-center justify-center gap-[10px] sm:gap-[20px] px-[10px] sm:px-[20px] mt-[100px]"
      >
        <h1 className="text-white text-[18px] sm:text-[30px] text-semibold">
          Register to <span className="text-blue-400">Virtual Assistant</span>
        </h1>
        <input
          type="text"
          placeholder="Enter your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full  h-[40px] sm:h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[10px] sm:px-[20px] py-[5px] sm:py-[10px] rounded-full text-[14px] sm:text-[18px]"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full h-[40px] sm:h-[60px] outline-none border-2 border-white bg-transparent text-white placeholder-gray-300 px-[10px] sm:px-[20px] py-[5px] sm:py-[10px] rounded-full text-[14px] sm:text-[18px]"
        />
        <div className="w-full  h-[40px] sm:h-[60px] border-2 border-white bg-transparent text-white relative rounded-full text-[14px] sm:text-[18px]">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full h-full outline-none bg-transparent text-white placeholder-gray-300  px-[10px] sm:px-[20px] py-[5px] sm:py-[10px] rounded-full text-[14px] sm:text-[18px]"
          />
          {!showPassword && (
            <FaEye
              className="absolute top-[12px] sm:top-[18px] right-[10px] sm:right-[20px] w-[15px] sm:w-[25px] cursor-pointer text-white"
              onClick={() => setShowPassword(true)}
            />
          )}
          {showPassword && (
            <FaEyeSlash
              className="absolute top-[12px] sm:top-[18px] right-[10px] sm:right-[20px] w-[15px] sm:w-[25px] cursor-pointer text-white"
              onClick={() => setShowPassword(false)}
            />
          )}
        </div>
        {err && <p className="text-red-500 text-[12px] sm:text-[17px]">*{err}</p>}
        <button
          type="submit"
          className="min-w-[100px] sm:min-w-[150px] h-[40px] sm:h-[60px] text-black font-semibold bg-white rounded-full text-[14px] sm:text-[19px]"
          disabled={loading}
        >
          {" "}
          {loading ? "Loading..." : "Sign Up"}
        </button>
        <p className="text-white text-center text-sm">
          Already have an account ?{" "}
          <span className="text-blue-400">
            <Link to={"/signin"}>Sign In</Link>
          </span>
        </p>
      </form>
    </div>
  );
}

export default SignUp;
