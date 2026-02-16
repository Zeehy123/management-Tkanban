import { TEMPLATES } from "../data/templates";

import TemplateCard from "../components/TemplateCrd";
import useKanban from "../hooks/useKanban";

export default function TemplatePage({ onProjectCreated }) {
  const { createProject } = useKanban();

  function handleSelect(template) {
    const newProject = {
      id: crypto.randomUUID(),
      name: template.name,
      columns: template.columns.map((col) => ({
        ...col,
        taskIds: [],
      })),
    };

    createProject(newProject);

    onProjectCreated();
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h1 className="text-3xl font-bold mb-2">Choose a Template</h1>
      <p className="text-gray-600 mb-8">
        Start quickly with a pre-defined workflow
      </p>

      <div className="grid md:grid-cols-3 gap-6">
        {Object.values(TEMPLATES).map((template) => (
          <TemplateCard
            key={template.id}
            template={template}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
}
