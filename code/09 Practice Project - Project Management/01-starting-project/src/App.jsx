import Sidebar from "./components/Sidebar";
import Projects from "./Projects";

function App() {
  return (
    <>
      {/* <h1 className="my-8 text-center text-5xl font-bold">Hello World</h1> */}
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1">
          <Projects />
        </div>
      </div>
    </>
  );
}

export default App;
