import { ColumnType, CardType } from "../../types/kanban";
import Card from "./Card";

interface Props {
  column: ColumnType;
  columns: ColumnType[];
  setColumns: React.Dispatch<React.SetStateAction<ColumnType[]>>;
}

const Column = ({ column, columns, setColumns }: Props) => {
  const addCard = () => {
    const title = prompt("Enter card title");
    if (!title) return;

    const newCard: CardType = {
      id: Math.random().toString(),
      title
    };

    const updatedColumns = columns.map(col =>
      col.id === column.id
        ? { ...col, cards: [...col.cards, newCard] }
        : col
    );

    setColumns(updatedColumns);
  };

  const deleteCard = (cardId: string) => {
    const updatedColumns = columns.map(col =>
      col.id === column.id
        ? {
            ...col,
            cards: col.cards.filter(card => card.id !== cardId)
          }
        : col
    );

    setColumns(updatedColumns);
  };

  return (
    <div
      style={{
        width: 300,
        background: "#f4f4f4",
        padding: 12,
        borderRadius: 6
      }}
    >
      <h3>{column.title}</h3>

      {column.cards.map(card => (
        <Card
          key={card.id}
          card={card}
          onDelete={() => deleteCard(card.id)}
        />
      ))}

      <button onClick={addCard}>+ Add Card</button>
    </div>
  );
};

export default Column;
