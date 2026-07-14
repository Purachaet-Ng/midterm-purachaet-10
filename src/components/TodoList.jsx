import React, { useEffect, useState } from "react";
import { check } from "zod";
import api from "../api/mainApi";
import { getAllTodos } from "../api/todoApi";
function TodoList({ todos }) {
  // console.log('todolist0', todos)
  const [checkBox, setCheckBox] = useState(false);
  const { id, content, isdone } = todos;

  const hdlCheckBox = async () => {
    try {
      setCheckBox(!checkBox);

      const res = await api.patch(`/todosv2/update/${id}`, {
        content: content,
        isdone: !checkBox,
      });
      console.log(res.data);
    } catch (error) {
      console.log("Todo list error", error);
    }
  };

  const hdlEdit = async (e) => {
    e.preventDefault();

    const editContent = prompt("Edit Content",content);
    try {
        const res = await api.patch(`/todosv2/update/${id}`,{
        content: editContent,
        isdone: checkBox,
      });
      console.log("res.data", res.data);
    //   await getAllTodos();
    } catch (error) {
        
    }
  };
  const hdlDelete = async (e) => {
    e.preventDefault();
    try {
      const res = await api.delete(`/todosv2/delete/${id}`);
      console.log("res.data", res.data);
      await getAllTodos();
    } catch (error) {
      console.log("Delete error", error);
    }
  };
  useEffect(() => {
    isdone && setCheckBox(true);
  }, []);
  return (
    <div className="flex mx-4 gap-2 items-center my-2">
      <input
        className="border"
        onChange={hdlCheckBox}
        type="checkbox"
        id={`box${id}`}
        defaultChecked={isdone}
      />

      <label
        className={`grow ${checkBox && "line-through"}`}
        htmlFor={`box${id}`}
      >
        {content}
      </label>
      <button
        className="bg-gray-200 rounded-full px-3 py-0.5"
        onClick={hdlEdit}
      >
        Edit
      </button>
      <button className="text-gray-200" onClick={hdlDelete}>
        X
      </button>
    </div>
  );
}

export default TodoList;
