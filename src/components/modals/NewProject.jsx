import { useState } from "react";
import useKanban from "../../hooks/useKanban";
import { TEMPLATES } from "../../data/templates";

export default function NewProject({ onClose }) {
  const { createProject } = useKanban();
  const [projectName, setProjectName] = useState("");
  const [selectedTemplate, setSelectedTemplate] = useState("");
  function handleSubmit(e) {
    if (!projectName || !selectedTemplate) return;

    const template = TEMPLATES[selectedTemplate];

    const newProject = {
      id: crypto.randomUUID(),
      name: projectName,
      columns: template.columns.map((col) => ({
        ...col,
        taskIds: [],
      })),
    };
    createProject(newProject);
    onClose();
  }
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-[#F2E3BB] w-[650px] max-h-[85vh] overflow-y-auto rounded-xl p-6 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-6 text-[#FB9B8F]">
          Create New Project
        </h2>

        {/* Project Name */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2 text-[#FB9B8F]">
            Project Name *
          </label>
          <input
            type="text"
            placeholder="Enter project name"
            value={projectName}
            onChange={(e) => setProjectName(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#FB9B8F] text-[#FB9B8F]"
          />
        </div>

        {/* Template Selection */}
        <div>
          <label className="block text-sm font-medium mb-3 text-[#F57799]">
            Template *
          </label>

          <div className="grid grid-cols-2 gap-4">
            {Object.values(TEMPLATES).map((template) => (
              <div
                key={template.id}
                onClick={() => setSelectedTemplate(template.id)}
                className={`border rounded-xl p-4 cursor-pointer transition ${
                  selectedTemplate === template.id
                    ? "border-[#F57799] ring-2 ring-[#F57799]/70"
                    : "hover:border-[#FDC3A1]"
                }`}
              >
                <h3 className="font-semibold mb-2 text-[#FF52A0]">
                  {template.name}
                </h3>

                <p className="text-sm text-[#F57799] mb-3">
                  {template.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {template.columns.map((col) => (
                    <span
                      key={col.id}
                      className="text-xs bg-[#FDC3A1] px-2 py-1 rounded"
                    >
                      {col.title}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer Buttons */}
        <div className="flex justify-end gap-3 mt-8 border-t pt-4">
          <button onClick={onClose} className="px-4 py-2 rounded-lg border">
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            disabled={!projectName || !selectedTemplate}
            className={`px-4 py-2 rounded-lg text-white ${
              projectName && selectedTemplate
                ? "bg-[#FF52A0] hover:bg-[#FF52A0]/90"
                : "bg-[#FDC3A1] cursor-not-allowed"
            }`}
          >
            Create Project
          </button>
        </div>
      </div>
    </div>
  );
}
