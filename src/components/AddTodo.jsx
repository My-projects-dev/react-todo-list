import { useState } from "react";
import Button from "../utilities/Button";

function AddTodo({ setlist }) {
  let [inputValue, setInputValue] = useState("");

  function handleClick() {
    let text = inputValue.trim();

    if (!text) return;

    let data = {
      id: Date.now(),
      text: text,
      isComplete: false,
    };

    setlist((prev) => [data, ...prev]);
    setInputValue("");
  }

  return (
    <div className="add_todo">
      <input
        className="add_todo__input"
        type="text"
        value={inputValue}
        onChange={(e) => {
          setInputValue(e.target.value);
        }}
      />
      <Button
        className="add_todo__add_button"
        onClick={handleClick}
        text="Add"
      />
    </div>
  );
}

export default AddTodo;
