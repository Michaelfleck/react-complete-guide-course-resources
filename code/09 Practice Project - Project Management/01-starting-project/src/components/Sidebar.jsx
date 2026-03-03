import React from "react";

function Sidebar({ projects, setProjects, selectedProject, setSelectedProject, isActive, setIsActive }) {
  return (
    <>
      <aside className="bg-gray-950 h-screen p-4 w-60 mt-8 rounded-tr-lg">
        <h1 className="text-white text-lg font-bold mt-12">YOUR PROJECTS</h1>
        <button
        onClick={() => setIsActive(true)}
        className="text-[#999491] bg-[#322E2A] py-2 px-3 rounded mt-4 mb-4 text-sm hover:bg-[#45413D] hover:text-white transition transform hover:scale-105">
          + Add Project
        </button>
        {projects.length > 0 && (
          <>
            {projects.map((item, index) => (
              <div 
              key={index}
              className={`text-white mb-2 hover:cursor-pointer p-1 ${selectedProject === index ? "bg-[#1C1816] rounded-sm" : ""}`}
              onClick={() => setSelectedProject(index)}
              >{item.title}</div>
            ))}
          </>
        )}
      </aside>
    </>
  );
}

export default Sidebar;
