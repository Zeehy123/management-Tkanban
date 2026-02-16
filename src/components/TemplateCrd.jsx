export default function TemplateCard({ template, onSelect }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition duration-200">
      <h3 className="text-xl font-semibold mb-2">{template.name}</h3>

      <p className="text-gray-600 text-sm mb-4">{template.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        {template.columns.map((col) => (
          <span key={col.id} className="text-xs bg-gray-100 px-2 py-1 rounded">
            {col.title}
          </span>
        ))}
      </div>

      <button
        onClick={() => onSelect(template)}
        className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Use Template
      </button>
    </div>
  );
}
