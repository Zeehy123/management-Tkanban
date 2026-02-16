import useKanban from "../../hooks/useKanban";

export default function BoardHeader() {
  const { state } = useKanban();

  const activeProject = state.projects.find(
    (p) => p.id === state.activeProjectId,
  );

  if (!activeProject) return null;

  return (
    <div className="flex items-center justify-between p-6 bg-[#FFCE99]/20">
      <div className="flex items-center gap-3">
        <h2 className="text-2xl font-semibold">{activeProject.name}</h2>
      </div>
    </div>
  );
}
