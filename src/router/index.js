import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import { Component } from "react";
import LoginPage from "../pages/LoginPage";
import TodoPage from "../pages/TodoPage";
import { getAllTodos } from "../api/todoApi";
import ProtectPage from "./ProtectPage";
import Register from "../pages/Resister";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: LoginPage },
      {
        Component: ProtectPage,
        children: [
          {
            path: "/todos",
            Component: TodoPage,
            loader: getAllTodos,
          },
        ],
      },
      {
        path:'/register',
        Component:Register
      }
    ],
  },
]);

export default router;
