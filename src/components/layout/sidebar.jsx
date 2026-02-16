import { useState } from "react";
import useKanban from "../../hooks/useKanban";
import NewProject from "../modals/NewProject";

export default function Sidebar() {
  const { state, switchProject } = useKanban();
  const [showModal, setShowModal] = useState(false);

  return (
    <aside className="w-64 bg-[#FDC3A1] text-white p-6 flex flex-col">
      <h1 className="text-xl font-bold mb-8">Project MTool</h1>

      <div className="flex-1">
        <p className="text-xs uppercase text-[#F57799] mb-3">Projects</p>

        <div className="space-y-2">
          {state.projects.map((project) => (
            <button
              key={project.id}
              onClick={() => switchProject(project.id)}
              className={`w-full text-left px-3 py-2 rounded-lg ${
                state.activeProjectId === project.id
                  ? "bg-[#EB4C4C]/30"
                  : "hover:bg-[#F57799]/50"
              }`}
            >
              {project.name}
            </button>
          ))}
        </div>
      </div>
      {showModal && <NewProject onClose={() => setShowModal(false)} />}
      <button
        onClick={() => setShowModal(true)}
        className="mt-2 bg-[#F57799] text-black py-2 rounded-lg"
      >
        + New Project
      </button>
    </aside>
  );
}
