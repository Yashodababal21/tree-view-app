import { useState } from "react";
import { ColumnType } from "../../types/kanban";
import Column from "./Column";

const initialData: ColumnType[] = [
  {
    id: "todo",
    title: "Todo",
    cards: [
      { id: "1", title: "Learn React basics" },
      { id: "2", title: "Setup project" }
    ]
  },
  {
    id: "inprogress",
    title: "In Progress",
    cards: [
      { id: "3", title: "Build Kanban board" }
    ]
  },
  {
    id: "done",
    title: "Done",
    cards: [
      { id: "4", title: "Understand requirements" }
    ]
  }
];

const KanbanBoard = () => {
  const [columns, setColumns] = useState<ColumnType[]>(initialData);

  return (
    <div
      style={{
        display: "flex",
        gap: 16,
        flexWrap: "wrap"
      }}
    >
      {columns.map(column => (
        <Column
          key={column.id}
          column={column}
          columns={columns}
          setColumns={setColumns}
        />
      ))}
    </div>
  );
};

export default KanbanBoard;
