import TreeView from "./components/TreeView";
import KanbanBoard from "./components/kanban/KanbanBoard";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h2>Tree View</h2>
      <TreeView />

      <hr style={{ margin: "40px 0" }} />

      <h2>Kanban Board</h2>
      <KanbanBoard />
    </div>
  );
}

export default App;
