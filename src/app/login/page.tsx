"use client";

import axios from 'axios';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';

const Login = () => {
  const router = useRouter()
  const [user, setUser] = useState({
    email: "",
    password: "",
  });
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [loading, setLoading] = useState(false)

  const onLogin = async () => {
    try {
      setLoading(true)
      const response = await axios.post("/api/users/login", user);
      console.log("Login success", response.data);
      router.push("/");
    } catch (error:any) {
      console.log("Login failed", error.response.data);
      toast.error(error.response.data.error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(()=> {
    if(user.email.length > 0 && user.password.length > 0) {
        setButtonDisabled(false);
    } else {
        setButtonDisabled(true);
    }
  }, [user])

  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1 className='mb-4 text-2xl'>Login</h1>
      <hr />
      <label htmlFor="email">Email</label>
      <input 
        type="email" 
        name="email" 
        id="email" 
        value={user.email} 
        onChange={(e) => setUser({...user, email: e.target.value})} 
        placeholder='Email' 
        className='p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:border-2 focus:border-blue-500'
      />
      <label htmlFor="password">Password</label>
      <input 
        type="password" 
        name="password" 
        id="password" 
        value={user.password} 
        onChange={(e) => setUser({...user, password: e.target.value})} 
        placeholder='Password' 
        className='p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:border-2 focus:border-blue-500' 
      />
      <button 
        className='p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:border-2 focus:border-blue-500'
        onClick={onLogin}
        disabled={buttonDisabled}
      >
        { loading ? "Logging in..." : "Login" }
      </button>
      <div>
        <span>Don't have an account?</span>
        <Link href="/signup"> Sign Up</Link>
      </div>
    </div>
  )
}

export default Login