import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import TaskManager from "./modules/task-manager/TaskManager";

const modules = [
  {
    name: "Task Manager",
    description: "Create and manage your tasks",
    path: "/task-manager",
    icon: "✅",
  },
  // future modules go here
];

function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-4xl font-bold text-gray-800 mb-2">GenAI Modules</h1>
      <p className="text-gray-500 mb-8">Select a module to get started</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((mod) => (
          <div
            key={mod.path}
            onClick={() => navigate(mod.path)}
            className="cursor-pointer bg-white rounded-2xl shadow-md p-6 flex flex-col gap-3 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 border border-gray-100"
          >
            <span className="text-4xl">{mod.icon}</span>
            <h2 className="text-xl font-semibold text-gray-800">{mod.name}</h2>
            <p className="text-sm text-gray-500">{mod.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/task-manager" element={<TaskManager />} />
        {/* future module routes go here */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
