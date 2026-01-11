import { useState } from "react";
import { TreeNodeType } from "../types/tree";

/* -------- Lazy Loading Simulation -------- */
const loadChildren = () =>
  new Promise<TreeNodeType[]>(resolve => {
    setTimeout(() => {
      resolve([
        { id: Math.random().toString(), name: "Lazy Child 1" },
        { id: Math.random().toString(), name: "Lazy Child 2" }
      ]);
    }, 1000);
  });

const TreeNode = ({ node }: { node: TreeNodeType }) => {
  const [expanded, setExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [children, setChildren] = useState<TreeNodeType[] | undefined>(
    node.children
  );

  const handleToggle = async () => {
    if (!expanded && !children) {
      setLoading(true);
      const data = await loadChildren();
      setChildren(data);
      setLoading(false);
    }
    setExpanded(!expanded);
  };

  return (
    <div style={{ marginLeft: 20 }}>
      {children && (
        <span
          onClick={handleToggle}
          style={{ cursor: "pointer", marginRight: 6 }}
        >
          {expanded ? "▼" : "▶"}
        </span>
      )}

      <span>{node.name}</span>

      <button
        style={{ marginLeft: 8 }}
        onClick={() => alert("Add child node - planned")}
      >
        +
      </button>

      <button
        style={{ marginLeft: 4 }}
        onClick={() => {
          if (window.confirm("Delete this node?")) {
            alert("Delete node - planned");
          }
        }}
      >
        ❌
      </button>

      {loading && <div style={{ marginLeft: 20 }}>Loading...</div>}

      {expanded &&
        children?.map(child => (
          <TreeNode key={child.id} node={child} />
        ))}
    </div>
  );
};

export default TreeNode;
