"use client";
import Link from 'next/link';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const SignUp = () => {
  const router = useRouter();
    const [user, setUser] = useState({
     email: "",
     password: "",
     username: ""
    });
    const [buttonDisabled, setButtonDisabled] = useState(false);
    const [loading, setLoading] = useState(false)

    const onSignUp = async () => {
        setButtonDisabled(true);
        try {
            setLoading(true)
            const response = await axios.post("/api/users/signup", user);
            console.log("Signup success", response.data);
            router.push("/login");
        } catch (error:any) {
            console.log("Signup failed", error.response.data);
            toast.error(error.response.data.error)
        } finally {
          setLoading(false)
        }
    }

    useEffect(()=> {
        if(user.email.length > 0 && user.password.length > 0 && user.username.length > 0) {
            setButtonDisabled(false);
        } else {
            setButtonDisabled(true);
        }
    }, [user])
    
  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1 className='mb-4 text-2xl'>{}</h1>
      <hr />
      <label htmlFor="username">Username</label>
      <input 
        type="text" 
        name="username" 
        id="username" 
        value={user.username} 
        onChange={(e) => setUser({...user, username: e.target.value})}  
        placeholder='Username' 
        className='p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:border-2 focus:border-blue-500' 
      />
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
        onClick={onSignUp}
        disabled={buttonDisabled}
      >
        { loading ? "Signing Up..." : "Sign Up" }
      </button>
      <div>
        <span>Already have an account?</span>
        <Link href="/login"> Login</Link>
      </div>
    </div>
  )
}

export default SignUp