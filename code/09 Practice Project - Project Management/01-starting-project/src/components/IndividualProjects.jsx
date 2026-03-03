import Reac, { useState, useRef } from "react";

//   id: Date.now(),
//   title: titleRef.current.value,
//   description: descriptionRef.current.value,
//   dueDate: dueDateRef.current.value,

function Individualprojects({ projects, setProjects, selectedProject, setSelectedProject }) {
  const [subTasks, setSubTasks] = useState(["Practice, practice, practice", "Learn advanced concepts", "Learn the basics"]);
  const taskRef = useRef(null)

  const currentProject = projects[selectedProject];

  function formatDate(newDate) {
      
      const formatted = new Intl.DateTimeFormat("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }).format(new Date(newDate));
        
        console.log(formatted);

    return formatted;
  }

  const removeTask = (item) => {
    // setSubTasks(subTasks.filter(task => task !== item))

    const updatedProjects = projects.map(p => (
        p.id === projects[selectedProject].id
        ? {...p, tasks: p.tasks.filter(task => task !== item)}
        : p
    ));

    setProjects(updatedProjects)
  }

  const removeProject = () => {
    const updatedProjects = projects.filter(p => p.id !== projects[selectedProject].id);
    setSelectedProject(null)
    setProjects(updatedProjects);
  }

  const addTask = () => {
    // setSubTasks([...subTasks, taskRef.current.value])

    console.log("currentProject: ", currentProject)
    console.log("projects: ", projects)

    const updatedProjects = projects.map(p => {
        console.log("selectedProject: ",selectedProject)
        console.log("projects[selectedProject]: ",projects[selectedProject])
        console.log("projects.id: ",projects[selectedProject].id)
        return p.id === projects[selectedProject].id
        ? {...p, tasks: [...p.tasks, taskRef.current.value]}
        : p}
    );

    setProjects(updatedProjects);
  }

  return (
    <>
      {projects && (
        <>
          <div className="mt-24 pl-10 w-[600px]">
            <div className="flex justify-between">
              <h1 className="text-[#43413D] font-bold text-3xl">
                {currentProject.title}
              </h1>
              <button className="hover:text-red-500"
              onClick={() => removeProject()}>Delete</button>
            </div>
            <div className="text-[#949494]">{formatDate(currentProject.dueDate)}</div>
            <div>{currentProject.description}</div>
            <hr className="my-4 border-t-2 border-[#E1DFDD] w-[480px]" />
            <h1 className="text-[#43413D] font-bold text-2xl">Tasks</h1>
            <div className="">
              <input ref={taskRef} className="bg-[#E1DFDD] p-1 rounded-sm" />
              <button onClick={() => addTask()} className="m-5">Add Task</button>
            </div>
            {currentProject.tasks.length > 0 && (
              <>
                <div className="pt-4"/>
                {currentProject.tasks.map((item) => (
                  <div className="flex justify-between bg-[#F2F2F2] p-2 rounded-sm" key={item}>
                    <span className="">{item}</span>
                    <button className="hover:text-red-500 text-sm" onClick={() =>removeTask(item)}>Clear</button>
                  </div>
                ))}
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}

export default Individualprojects;
