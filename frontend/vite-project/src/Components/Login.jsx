import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import Header from "./Header";
import { setUser } from "./redux/authSlice";
import { useDispatch } from "react-redux";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [user, setuser] = useState({
    email: "",
    password: "",
  });
  const changeHandler = (e) => {
    setuser({ ...user, [e.target.name]: e.target.value });
  };

  const clickHandler = async () => {
    try {
      const res = await axios.post("http://localhost:8000/login", user, {
        headers: {
          "Content-Type": "application/json",
        },
        withCredentials: true,
      });
      // console.log(res)
      if (res.data.success) {
        toast.success(res?.data?.message);
        dispatch(setUser(res?.data?.user));
       setTimeout(() => {
         navigate("/");
       }, 1000);
        // console.log(res.data.message)
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response.data.message);
    }
  };
  return (
    <>
      <Header />

      <div className="flex flex-col justify-center items-center gap-4 pt-[15vh]">
        <h1 className="text-3xl font-bold text-[#1B2CC1]">Login YourSelf!</h1>
        <input
          name="email"
          onChange={changeHandler}
          value={user.email}
          placeholder="Enter Email"
          type="text"
          className="px-2 py-1 font-semibold rounded-md w-6/16 border-2 text-[#1B2CC1]  border-[#091540] outline-none"
        />
        <input
          name="password"
          onChange={changeHandler}
          value={user.password}
          placeholder="Enter Password"
          type="password"
          className="px-2 py-1 font-semibold rounded-md w-6/16 border-2 text-[#1B2CC1]  border-[#091540] outline-none"
        />
        <button
          onClick={clickHandler}
          className="cursor-pointer  hover:bg-[#7692FF] py-1 px-3 rounded-md  hover:text-[#091540] font-bold text-[#7692FF] bg-[#091540]"
        >
          Sign In
        </button>
        <span className="text-lg">
          Don't have account?{" "}
          <Link
            onClick={() => navigate("/register")}
            className="text-blue-700 hover:text-blue-800 font-semibold"
          >
            Register
          </Link>
        </span>
        {/* <ToastContainer position="bottom-right" autoClose={2000} />{" "} */}
      </div>
    </>
  );
};

export default Login;
