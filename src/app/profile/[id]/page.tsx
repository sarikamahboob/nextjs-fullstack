import React from 'react'

const UserProfile = ({params}: {params: {id: string}}) => {
  return (
    <div className='flex flex-col items-center justify-center min-h-screen py-2'>
      <h1 className='mb-4 text-2xl'>Profile</h1>
      <hr />
      <p className='text-4xl'>Profile Page {params.id}</p>
      <button className='p-2 border border-gray-300 rounded-md mb-4 focus:outline-none focus:border-2 focus:border-blue-500'>Logout</button>
    </div>
  )
}

export default UserProfile