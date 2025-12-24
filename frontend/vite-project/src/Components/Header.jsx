import axios from "axios";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { setUser } from "./redux/authSlice";

const Header = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const {user} = useSelector(store=>store.auth)
  const clickHandler = async () => {
    try {
      const res = await axios.get("http://localhost:8000/logout", {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });

      if (res.status) {
        // console.log(res);
        toast.success(res.data.message);
        dispatch(setUser(null))
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      }
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <div>
      <nav className="h-[13vh] w-[100vw] flex md:flex-row flex-col justify-around items-center bg-[#091540]">
        <h1 className="text-4xl font-black text-[#ABD2FA]">Todo App</h1>
        {user?<div className="flex items-center  gap-5">
          <p className="text-white shadow-sm rounded-lg px-2 py-1 shadow-gray-300 ">{user?.name}</p>
          <button
          onClick={clickHandler}
          className="text-xl px-2 py-1 rounded-md cursor-pointer bg-[#ABD2FA] font-semibold hover:bg-black hover:text-white"
        >
          Logout
        </button>
        </div>:
        <div className="flex gap-2">
          <button
          onClick={()=>navigate("/login")}
          className="text-xl flex justify-center items-center px-2 py-1 rounded-md cursor-pointer bg-[#ABD2FA] font-semibold hover:bg-black hover:text-white"
        >
          Login
        </button>
        <button
          onClick={()=>navigate("/register")}
          className="flex justify-center items-center text-xl px-2 py-1 rounded-md cursor-pointer bg-[#ABD2FA] font-semibold hover:bg-black hover:text-white"
        >
          Register
        </button>
        </div>
        }
      </nav>
      <ToastContainer position="bottom-right" autoClose={2000} />
    </div>
  );
};

export default Header;
