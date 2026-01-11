import { useState } from "react";
import { CardType } from "../../types/kanban";

interface Props {
  card: CardType;
  onDelete: () => void;
}

const Card = ({ card, onDelete }: Props) => {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(card.title);

  return (
    <div
      style={{
        background: "#fff",
        padding: 8,
        marginBottom: 8,
        borderRadius: 4
      }}
    >
      {editing ? (
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          onBlur={() => setEditing(false)}
        />
      ) : (
        <p onDoubleClick={() => setEditing(true)}>{text}</p>
      )}

      <button onClick={onDelete}>Delete</button>
    </div>
  );
};

export default Card;
