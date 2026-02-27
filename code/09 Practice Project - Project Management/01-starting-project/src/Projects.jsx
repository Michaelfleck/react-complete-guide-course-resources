import React from "react";
import { useState } from "react";

import ClipboardImg from "./assets/no-projects.png";

function Projects() {
  const [isActive, setIsActive] = useState(false);

  function newProject() {
    setIsActive((prev) => !prev);
  }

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
        <div className="flex h-full w-full items-center justify-center ">
          <div className="flex flex-col items-center justify-center gap-4 mx-auto p-50">
            <div className="flex justify-items-end">
              <button onClick={() => newProject()}>Cancel</button>
              <button className="p-2 bg-black text-white rounded-lg px-6">
                Save
              </button>
            </div>
            <span>TITLE</span>
            <input />
            <span>DESCRIPTION</span>
            <input />
            <span>DUE DATE</span>
            <input />
          </div>
        </div>
      )}
    </>
  );
}

export default Projects;
