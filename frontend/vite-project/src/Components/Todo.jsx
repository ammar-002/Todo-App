import axios from "axios";
import React, { useEffect, useState } from "react";
import { MdArrowBack } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
const Todo = () => {
  const params = useParams();
  const todoId = params.id;
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [create,setCreate] = useState(null)
  const getTodoById = async (req, res) => {
    try {
      const res = await axios.get(`http://localhost:8000/get/${todoId}`, {
        withCredentials: true,
      });
      console.log(res?.data)
      if (res.data.success) {
        setTitle(res?.data?.todo?.title);
        setDescription(res?.data?.todo?.description);
        setCreate(res?.data?.todo?.createdAt)
      }
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    getTodoById();
  }, []);
  const date= new Date(create).toLocaleDateString()

  return (
    <div className="pt-5">
      <div className="bg-[#091540] mt-10   mx-auto text-white rounded-2xl shadow-md p-4 pb-10 w-full max-w-md hover:scale-101 relative transition-transform duration-300">
        <h1 className="text-center text-white text-3xl font-semibold flex flex-col gap-2">
          See Details <hr className="text-gray-400 border-1" />{" "}
        </h1>
        <div className="mt-4">
          <h2 className="text-xl font-bold text-[#7692FF] mb-2 flex flex-col gap-2">
            <span className="text-2xl ">Title:</span>
            <span className="text-gray-400 text-md font-semibold">{title}</span>
          </h2>
          <h2 className="text-xl font-bold text-[#7692FF] mb-2 flex flex-col gap-2">
            <span className="text-2xl">Description:</span>
            <span className="text-gray-400 text-lg font-normal">
              {description}
            </span>
          </h2>
          <h2 className="text-xl font-bold text-[#7692FF] mb-2 flex flex-col gap-2">
            <span className="text-2xl">Created:</span>
            <span className="text-gray-400 text-lg font-normal">
              {date}
            </span>
          </h2>
        </div>
        <div>
          
        </div>
        <div
          className="p-2 bg-white rounded-full  hover:bg-gray-300 hover:text-[back] text-lg inline-block absolute top-2 left-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <MdArrowBack className="text-[#091540] " />
        </div>
      </div>
    </div>
  );
};

export default Todo;
