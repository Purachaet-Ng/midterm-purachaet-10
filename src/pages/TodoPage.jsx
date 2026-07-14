import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router";
import TodoList from "../components/TodoList";
import api from "../api/mainApi";
import { getAllTodos } from "../api/todoApi";
import { addTodoSchemas } from "../schemas/addTodoSchemas";
import { toast } from "react-toastify";

function TodoPage() {
  const [content, setContent] = useState({
    content: '',
  });
  const [todosList, setTodosList] = useState(useLoaderData());
 

  //   console.log("todosList", todosList);
  const hdlOnChange = (e) => {
    const { value } = e.target;

    setContent((prev) => ({ ...prev, ["content"]: value }));
    console.log("content", content);
  };
  const hdlAdd = async (e) => {
    e.preventDefault();
    console.log("content", content);

    const validateContent = addTodoSchemas.safeParse(content);
    if (!validateContent.success) {
      const { content } = validateContent.error.flatten().fieldErrors;
      if (content[0]) {
        toast.error(content[0]);
      }
      return
    }

    try {
      const res = await api.post("/todosv2", content);
      console.log("res.data", res.data);
      const loader = await getAllTodos();
        // console.log('loader', loader)
      setTodosList(loader);
      toast.success('Add todo successful')
    } catch (error) {
      console.log("Add error:", error);
    }
  };
  useEffect(() => {
    // setTodosList(loaderData)
  }, []);
  return (
    <div className="bg-white w-150 mx-auto  mt-10 px-5 rounded-2xl">
      <h1 className="mx-4 py-5 font-bold text-2xl">My Todo</h1>

      <form
        className=" flex justify-between gap-2 mx-4"
        onSubmit={hdlAdd}
        name="content"
      >
        <input
          className=" grow px-2"
          onChange={hdlOnChange}
          type="text"
          placeholder="new task"
        />
        <button className="bg-blue-400 w-15 text-white rounded-full py-1 ">
          Add
        </button>
      </form>

      <hr className="my-5 text-gray-300" />
      <div className="pb-5">
        {todosList.sort((a,b)=>a.id-b.id)?.map((el) => (
          <TodoList todos={el} key={el.id} />
        ))}
        {/* <TodoList todos={todosList[0]}/> */}
      </div>
    </div>
  );
}

export default TodoPage;
