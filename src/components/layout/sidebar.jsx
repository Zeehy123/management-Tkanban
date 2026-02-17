import { useState } from "react";
import useKanban from "../../hooks/useKanban";
import NewProject from "../modals/NewProject";

export default function Sidebar() {
  const { state, switchProject, deleteProject } = useKanban();
  const [showModal, setShowModal] = useState(false);

  return (
    <aside className="w-64 bg-[#EAEFEF] text-white p-6 flex flex-col">
      <h1 className="text-xl font-bold text-[#7AB2B2] mb-8">Project MTool</h1>

      <div className="flex-1">
        <p className="text-xs uppercase text-[#25343F] mb-3">Projects</p>

        <div className="space-y-2">
          {state.projects.map((project) => (
            <div
              key={project.id}
              className={`flex items-center text-blue justify-between px-3 py-2 rounded-lg cursor-pointer ${
                state.activeProjectId === project.id
                  ? "bg-[#25343F]/30"
                  : "hover:bg-[#25343F]/50"
              }`}
              onClick={() => switchProject(project.id)}
            >
              <span className="text-blue-200">{project.name}</span>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  deleteProject(project.id);
                }}
                className="text-md text-[#FF9B51] hover:text-white cursor-pointer"
              >
                ✕
              </button>
            </div>
          ))}
        </div>
      </div>
      {showModal && <NewProject onClose={() => setShowModal(false)} />}
      <button
        onClick={() => setShowModal(true)}
        className="mt-2 bg-[#088395]/20 text-black py-2 rounded-lg cursor-pointer"
      >
        + New Project
      </button>
    </aside>
  );
}
