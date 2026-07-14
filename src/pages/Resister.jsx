import React, { useState } from "react";
import { useNavigate } from "react-router";
import { NavLink } from "react-router";
import { toast } from "react-toastify";
import { registerSchemas } from "../schemas/registerSchemas";
import api from "../api/mainApi";
function Register() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: '',
    confirmPassword: '',
  });

  const hdlRegister = async (e) => {
    e.preventDefault();

    //Check Validation before api
    console.log('formData', formData)
    const validationResult = registerSchemas.safeParse(formData);
    console.log(validationResult)
    if (!validationResult.success) {
      const { username, password , confirmPassword} = validationResult.error.flatten().fieldErrors
        validationResult.error.flatten().fieldErrors;
      if (username?.[0]) {
        toast.error(username[0]);
      }
      if (password?.[0]) {
        toast.error(password[0]);
      }
      if (confirmPassword?.[0]) {
        toast.error(confirmPassword[0]);
      }
      return;
    }


      try {
      console.log("formData", formData);
      const postFormdata ={
            username:formData.username,
            password:formData.password
      }
      console.log('postFormdata', postFormdata)
      const res = await api.post("/auth/register",postFormdata
         );
      console.log('res.data', res.data)

      
      // console.log('username', username)
      
      navigate('/')
      toast.success('Login Success')
    } catch (error) {
      console.log("error");
      toast.error('Please try again')
    }
  };
  const hdlOnChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // console.log('formData', formData)
  };
  return (
    <div className="flex flex-col w-90 mx-auto p-10 rounded-2xl  bg-white my-10 items-center">
      <p className="font-bold m-3 text-3xl">Register</p>
      <p>สร้างบัญชีผู้ใช้สำหรับเข้าสอบ</p>
      <form className=" flex flex-col gap-3 mt-10 " onSubmit={hdlRegister}>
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
        <input
          className="border rounded-md px-2 py-1 text-md"
          onChange={hdlOnChange}
          name="confirmPassword"
          placeholder="confirm password"
          type="password"
        />
        <button className="bg-blue-400 rounded-md px-2 py-1  text-white">
          SIGN UP
        </button>
      </form>
      <div className="text-sm flex mt-2">
        <p>Already have an account? </p>
        <NavLink to="/" className="text-blue-400">
          Log In
        </NavLink>
      </div>
      <div className="text-sm flex mt-2"></div>
    </div>
  );
}

export default Register;
