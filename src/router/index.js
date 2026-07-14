import { createBrowserRouter } from "react-router";
import MainLayout from "../layouts/MainLayout";
import { Component } from "react";
import LoginPage from "../pages/LoginPage";
import TodoPage from "../pages/TodoPage";
import { getAllTodos } from "../api/todoApi";

const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
        { index: true, Component: LoginPage },
        {
            path:'/todos',
            Component:TodoPage,
            loader:getAllTodos

        }
    ],
  },
]);

export default router;
