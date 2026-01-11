import TreeNode from "./TreeNode";
import { TreeNodeType } from "../types/tree";

const mockData: TreeNodeType[] = [
  {
    id: "1",
    name: "A",
    children: [
      {
        id: "2",
        name: "B",
        children: [{ id: "3", name: "C" }]
      },
      { id: "4", name: "C" }
    ]
  }
];

const TreeView = () => {
  return (
    <div>
      {mockData.map(node => (
        <TreeNode key={node.id} node={node} />
      ))}
    </div>
  );
};

export default TreeView;
