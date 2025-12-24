import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./Components/Login";
import Home from "./Components/Home";
import Todo from "./Components/Todo";
import Register from "./Components/Register";
import Protected from "./Components/Protected";
const App = () => {
  const appRouter = createBrowserRouter([
    {
      path: "/login",
      element: <Login />,
    },
    {
      path: "/",
      element: <Protected><Home /></Protected>,
    },
      {
      path: "/todo/:id",
      element: <Protected><Todo /></Protected> ,
    },
    {
      path: "/register",
      element: <Register />,
    },
  ]);
  return (
    <div className="bg-[#ABD2FA] min-h-screen   ">
      <RouterProvider router={appRouter}></RouterProvider>
    </div>
  );
};

export default App;
