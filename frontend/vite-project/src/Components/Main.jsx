import React, { useEffect, useState } from "react";
import axios from "axios";
import { CiEdit } from "react-icons/ci";
import { MdDelete } from "react-icons/md";
import { ToastContainer, toast } from "react-toastify";
import { Link, useNavigate } from "react-router";
const Main = () => {
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const [todosList, settodosList] = useState([]);
  const [editId, seteditId] = useState(null);

  const updateHandle = async () => {
    try {
      const res = await axios.put(
        `http://localhost:8000/update/${editId}`,
        { title, description },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        // alert("Updated Successfully");
        settitle("");
        setdescription("");
        seteditId(null); // ✅ Reset edit mode
        toast.success("Updated Todo Successfully");
        fetchTodos();
      }
    } catch (error) {
      console.log(error.response.data.message);
    }
  };

  const deleteHandle = async (id) => {
    try {
      const res = await axios.delete(`http://localhost:8000/delete/${id}`, {
        withCredentials: true,
      });
      fetchTodos();
      toast.success("Deleted Todo Successfully");
    } catch (error) {
      console.log(error);
    }
  };
  const editHandle = async (todo) => {
    seteditId(todo._id);
    settitle(todo.title);
    setdescription(todo.description);
  };
  const fetchTodos = async () => {
    try {
      const res = await axios.get("http://localhost:8000/getalltodos", {
        withCredentials: true,
      });
      if (res.data.success) {
        settodosList(res.data.todos);
      }
    } catch (error) {
      console.log(error);
    }
  };
  const clickHandle = async () => {
    try {
      const res = await axios.post(
        "http://localhost:8000/create",
        { title, description },
        {
          headers: {
            "Content-Type": "application/json",
          },
          withCredentials: true,
        }
      );
      if (res.data.success) {
        toast.success("New Todo Created!");
        settitle("");
        setdescription("");
        fetchTodos();
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };
  useEffect(() => {
    fetchTodos();
  }, [todosList]);
  const navigate = useNavigate();
  return (
    <div className="flex flex-col items-center   min-h-[79vh] pb-3   ">
      <div className="w-[80vw]  flex flex-col items-center gap-2 ">
        <div className="inputs flex flex-col mt-2 md:w-4/8 w-6/8 gap-1">
          <h1 className="text-2xl font-bold text-gray-700 text-center">
            Add Your Task
          </h1>
          <input
            value={title}
            onChange={(e) => settitle(e.target.value)}
            type="text"
            placeholder="Add a Title Here."
            className="px-2 py-1 font-semibold rounded-md border-2 text-[#1B2CC1]  border-[#091540] outline-none"
          />
          <textarea
            value={description}
            onChange={(e) => setdescription(e.target.value)}
            type="text"
            placeholder="Add Description Here."
            className="px-2 py-1 font-semibold rounded-md  border-2 text-[#1B2CC1]  border-[#091540] outline-none min-h-[5vh]"
          ></textarea>
        </div>
        {editId ? (
          <button
            onClick={updateHandle}
            className="cursor-pointer hover:bg-[#7692FF] py-1 px-3 rounded-md  hover:text-[#091540] font-bold text-[#7692FF] bg-[#091540]"
          >
            Save Changes
          </button>
        ) : (
          <button
            onClick={clickHandle}
            className="cursor-pointer hover:bg-[#7692FF] py-1 px-3 rounded-md  hover:text-[#091540] font-bold text-[#7692FF] bg-[#091540]"
          >
            Add Todo
          </button>
        )}
      </div>

      {/* Fetching Todos */}
      <h1 className="text-2xl font-bold text-gray-400 mt-3 ">Your Todos</h1>
      {todosList.length === 0 ? (
        <h1 className="mt-15 text-2xl text-gray-400">No Todos Added Yet!</h1>
      ) : (
        <div className="w-[90vw] md:w-[50vw]  rounded-lg flex flex-col gap-2 mt-3">
          {todosList.map((todo, index) => {
            return (
              <div
                key={todo._id}
                className="bg-[#7692FF] rounded-md p-2 flex justify-between "
              >
                <h1 className="flex gap-2 font-semibold break-words cursor-pointer hover:text-blue-700 w-[90%] md:w-[80%] "  >
                  <span className="text-gray-800 text-md ">{index + 1}. </span>
                  <Link to = {`/todo/${todo._id}`} >
                  {todo.title}
                  </Link>
                </h1>
                

                <div className="actions flex items-center gap-2">
                  <div
                    onClick={() => editHandle(todo)}
                    className="text-lg text-white bg-[#091540] rounded-full p-1 cursor-pointer"
                  >
                    {" "}
                    <CiEdit />{" "}
                  </div>
                  <div
                    onClick={() => deleteHandle(todo._id)}
                    className="text-lg text-white bg-[#091540] rounded-full p-1 cursor-pointer"
                  >
                    <MdDelete />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <ToastContainer position="bottom-right" autoClose={2000} />
    </div>
  );
};

export default Main;
