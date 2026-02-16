import { KanbanProvider } from "../src/store/KanbanContext";
import BoardPage from "./pages/BoardPage";
import TemplatePage from "./pages/Template";

export default function App() {
  return (
    <KanbanProvider>
      {/* <TemplatePage /> */}
      <BoardPage />
    </KanbanProvider>
  );
}
