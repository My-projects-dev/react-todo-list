import { useState } from "react";

function Total({ list }) {
  let total = list.length;
  let completed = list.filter((item) => item.isComplete).length;

  return (
    <div className="total">
      <p className="total__all">Total: {total}</p>
      <p className="total__completed">Completed: {completed}</p>
      <p className="total__uncompleted">Uncompleted: {total - completed}</p>
    </div>
  );
}

export default Total;
