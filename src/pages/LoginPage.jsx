import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router";
import api from "../api/mainApi";
import { useUserStore } from "../store/userStore";
import { toast } from "react-toastify";
import { loginSchemas } from "../schemas/loginSchemas";
function LoginPage() {
  const setUser = useUserStore((state) => state.setUser);
  const setToken = useUserStore((state) => state.setToken);
  const navigate =useNavigate()
  
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  });

  //Add event when input change and store to formData
  const hdlOnChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // console.log('formData', formData)
  };

  //Add event whent login
  const hdlLogin = async (e) => {
    e.preventDefault();


    //Check Validation before api
    const validationResult = loginSchemas.safeParse(formData)
    if(!validationResult.success){
        const {username,password} =validationResult.error.flatten().fieldErrors
        if(username[0]){
            toast.error(username[0])
        }
        if(password[0]){
            toast.error(password[0])
        }
        return
    }

    
    try {
      console.log("formData", formData);

      const res = await api.post("/auth/login", formData);
      // console.log('res.data', res.data.user)

      const { token, username } = res.data.user;
      // console.log('username', username)
      setUser(username)
      setToken(token)
      
      navigate('/todos')
      toast.success('Login Success')
    } catch (error) {
      console.log("error");
      toast.error('Please try again')
    }
  };

  return (
    <div className="flex flex-col w-90 mx-auto p-10 rounded-2xl  bg-white my-10 items-center">
      <p className="font-bold m-3 text-3xl">Welcome</p>
      <p>ล็อกอินเพื่อเข้าสู่ระบบ Frontend Dev</p>
      <form className=" flex flex-col gap-3 mt-10 " onSubmit={hdlLogin}>
        <input
          className="border rounded-md px-2 py-1 text-md"
          onChange={hdlOnChange}
          type="text"
          name="username"
          placeholder="username"
        />
        <input
          className="border rounded-md px-2 py-1 text-md"
          onChange={hdlOnChange}
          name="password"
          placeholder="password"
          type="password"
        />
        <button className="bg-blue-400 rounded-md px-2 py-1  text-white">
          LOG IN
        </button>
      </form>
      <div className="text-sm flex mt-2">
        <p >Don't have an account?  </p>
        <NavLink to='/register' className='text-blue-400'>Register</NavLink>
      </div>
    </div>
  );
}

export default LoginPage;
