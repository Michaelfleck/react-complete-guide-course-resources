import React, { useState, useRef } from "react";

import ClipboardImg from "./assets/no-projects.png";

function Projects({ projects, setProjects, isActive, setIsActive }) {
  

  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const dueDateRef = useRef(null);

  function newProject() {
    setIsActive((prev) => !prev);
  }

  const handleSave = () => {
    const newFormData = {
      id: Date.now(),
      title: titleRef.current.value,
      description: descriptionRef.current.value,
      dueDate: dueDateRef.current.value,
      tasks: [],
    };

    setProjects((prev) => [...prev, newFormData]);

    console.log("Saved: ", newFormData);
    console.log("-------------");
    console.log("Projects: ", projects);

    titleRef.current.value = '';
    descriptionRef.current.value = '';
    dueDateRef.current.value = '';

    newProject();
  };

  return (
    <>
      {!isActive ? (
        <div className="flex h-full w-full items-center justify-center">
          <div className="flex flex-col items-center justify-center gap-4 mx-auto">
            <img
              src={ClipboardImg}
              className="h-14 w-15"
              alt="Clipboard with a checkmark"
            />
            <h1 className="font-bold text-[#625F5C]">No Project Selected</h1>
            <p className="text-[#919191]">
              Select a project or get started with a new one
            </p>
            <button
              onClick={() => newProject()}
              className="text-[#999491] bg-[#322E2A] p-1 rounded mt-4 hover:bg-[#45413D] hover:text-white transition transform hover:scale-105"
            >
              Create new project
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-col h-full items-start ml-10 justify-center">
          <div className="flex flex-col gap-4 w-[600px] rounded-lg">
            <div className="flex justify-end gap-5">
              <button onClick={() => newProject()}>Cancel</button>
              <button
                className="p-2 bg-black text-white rounded-lg px-6"
                onClick={handleSave}
              >
                Save
              </button>
            </div>
            <span className="text-[#615C59]">TITLE</span>
            <input
              ref={titleRef}
              className="bg-[#E1DFDD] w-full rounded-sm py-1 border-b-2 border-[#D1CFCD] focus:border-[#4F4D4B] focus:outline-none focus:ring-0"
            />
            <span className="text-[#615C59]">DESCRIPTION</span>
            <input
              ref={descriptionRef}
              className="bg-[#E1DFDD] w-full rounded-sm leading-5 align-top resize-none h-20 border-b-2 border-[#D1CFCD] focus:border-[#4F4D4B] focus:outline-none focus:ring-0"
            />
            <span className="text-[#615C59]">DUE DATE</span>
            <input
              ref={dueDateRef}
              className="bg-[#E1DFDD] w-full rounded-sm py-1 border-b-2 border-[#D1CFCD] focus:border-[#4F4D4B] focus:outline-none focus:ring-0"
              type="date"
            />
          </div>
        </div>
      )}
    </>
  );
}

export default Projects;
