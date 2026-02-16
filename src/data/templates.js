export const TEMPLATES = {
  default: {
    id: "default",
    name: "Default ",
    description: "Simple task tracking workflow",
    columns: [
      { id: "todo", title: "To Do" },
      { id: "in-progress", title: "In Progress" },
      { id: "done", title: "Done" },
    ],
  },

  marketing: {
    id: "marketing",
    name: "Marketing Campaign",
    description: "Manage campaigns from ideation through performance analysis.",
    columns: [
      { id: "ideas", title: "Ideas" },
      { id: "planning", title: "Planning" },
      { id: "content", title: "Content Creation" },
      { id: "review", title: "Review" },
      { id: "published", title: "Published" },
      { id: "analysis", title: "Analysis" },
    ],
  },

  software: {
    id: "software",
    name: "Software Development",
    description: "Track features and bugs from backlog to deployment.",
    columns: [
      { id: "backlog", title: "Backlog" },
      { id: "development", title: "Development" },
      { id: "code-review", title: "Code Review" },
      { id: "testing", title: "Testing" },
      { id: "deployment", title: "Deployment" },
    ],
  },
};
