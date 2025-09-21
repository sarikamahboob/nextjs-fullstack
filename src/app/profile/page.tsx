"use client"
import React, { useEffect, useState } from 'react'
import { toast } from 'react-hot-toast'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import axios from 'axios'

const Profile = () => {
  const router = useRouter()
  const [data, setData]:any = useState(null)
  const handleLogout = async () => {
    try {
      await axios.get('/api/users/logout')
      toast.success('Logout successful')
      router.push('/login')
    } catch (error:any) {
      console.log(error.message)
      toast.error(error.message)
    }
  }
  const getUserDetails = async () => {
    const response = await axios.get('/api/users/me')
    setData(response.data.data)
  }

  useEffect(()=> {
    getUserDetails()
  }, [])
  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1 className='mb-4 text-2xl'>Profile</h1>
      <hr />
      <p>Profile Page</p>
      <h2 className='text-2xl text-blue-500'>{ data ? <Link href={`/profile/${data?._id}`}>{data?.username}</Link> : "" }</h2>
      <hr />
      <button 
        className='p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:border-2 focus:border-blue-500'
        onClick={handleLogout}
      >
        Logout
      </button>
    </div>
  )
}

export default Profile