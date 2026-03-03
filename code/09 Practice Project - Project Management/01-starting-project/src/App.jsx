import IndividualProjects from "./components/IndividualProjects";
import Sidebar from "./components/Sidebar";
import Projects from "./Projects";

import { useState } from "react";

function App() {
  const [projects, setProjects] = useState([
    {
      id: Date.now(),
      title: "Learning React",
      description: "Learn React from the group up.",
      dueDate: "2026-03-01",
      tasks: [
        "Practice, practice, practice",
        "Learn advanced concepts",
        "Learn the basics",
      ],
    },
  ]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isActive, setIsActive] = useState(false);
  return (
    <>
      {/* <h1 className="my-8 text-center text-5xl font-bold">Hello World</h1> */}
      <div className="flex h-screen">
        <Sidebar
          projects={projects}
          setProjects={setProjects}
          selectedProject={selectedProject}
          setSelectedProject={setSelectedProject}
          isActive={isActive}
          setIsActive={setIsActive}
        />
        <div className="flex-1">
          {selectedProject === null ? (
            <Projects
              projects={projects}
              setProjects={setProjects}
              isActive={isActive}
              setIsActive={setIsActive}
            />
          ) : (
            <IndividualProjects
              projects={projects}
              setProjects={setProjects}
              selectedProject={selectedProject}
              setSelectedProject={setSelectedProject}
            />
          )}
        </div>
      </div>
    </>
  );
}

export default App;
