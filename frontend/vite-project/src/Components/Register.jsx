import React from "react";
import Header from "./Header";
import { toast, ToastContainer } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setUser } from "./redux/authSlice";
import { useState } from "react";
const Register = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [User,setuser] = useState({
    name:"",
    email:"",
    password:"",
  })

  const changeHandler = (e)=>{
    setuser({...User,[e.target.name]:e.target.value})
  }
  const submitHandle = async () => {
    try {
      const res = await axios.post(`http://localhost:8000/register`, User, {
        headers: { "Content-Type": "application/json" },
        withCredentials:true
      });
      // console.log(res)
      if(res?.data?.success){
        toast.success(res?.data?.message)
        dispatch(setUser(res?.data?.newUser))
        setTimeout(() => {
          navigate("/")
        }, 1000);
      }

    } catch (error) {
      console.log(error);
      toast.error(error?.response?.data?.message);
    }
  };
  return (
    <div>
      <Header />
      <div>
        <div className="flex flex-col justify-center items-center gap-4 pt-[10vh]">
          <h1 className="text-3xl font-bold text-[#1B2CC1]">
            Register YourSelf!
          </h1>
          <input
            name="name"
            value={User.name}
            onChange={changeHandler}
            placeholder="Enter Full Name"
            type="text"
            className="px-2 py-1 font-semibold rounded-md w-6/16 border-2 text-[#1B2CC1]  border-[#091540] outline-none"
          />
          <input
            name="email"
            value={User.email}
            onChange={changeHandler}
            placeholder="Enter Email"
            type="email"
            className="px-2 py-1 font-semibold rounded-md w-6/16 border-2 text-[#1B2CC1]  border-[#091540] outline-none"
          />
          <input
            name="password"
            value={User.password}
            onChange={changeHandler}
            placeholder="Enter Password"
            type="password"
            className="px-2 py-1 font-semibold rounded-md w-6/16 border-2 text-[#1B2CC1]  border-[#091540] outline-none"
          />
          <button
            onClick={submitHandle}
            className="cursor-pointer  hover:bg-[#7692FF] py-1 px-3 rounded-md  hover:text-[#091540] font-bold text-[#7692FF] bg-[#091540]"
          >
            Register
          </button>
          <span className="text-lg">
            Already have an account?{" "}
            <Link
              onClick={() => navigate("/login")}
              className="text-blue-700 hover:text-blue-800 font-semibold"
            >
              Login
            </Link>
          </span>
          <ToastContainer position="bottom-right" autoClose={2000} />{" "}
        </div>
      </div>
    </div>
  );
};

export default Register;
