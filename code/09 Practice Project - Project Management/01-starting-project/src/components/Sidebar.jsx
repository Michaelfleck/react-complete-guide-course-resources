import React from 'react'

function Sidebar() {
  return (
    <>
        <div className="bg-gray-950 h-screen p-4 w-60 mt-8 rounded-tr-lg">
            <h1 className='text-white text-lg font-bold mt-12'>YOUR PROJECTS</h1>
            <button className="text-[#999491] bg-[#322E2A] py-2 px-3 rounded mt-4 text-sm hover:bg-[#45413D] hover:text-white transition transform hover:scale-105">+ Add Project</button>
        </div>
    </>
  )
}

export default Sidebar