import { useState } from "react";
import { api } from "../services/api";

export default ({ reload }) => {
  const [title, setTitle] = useState("");
  return (
    <>
      <input onChange={(e) => setTitle(e.target.value)} />
      <button onClick={() => api.post("/tasks", { title }).then(reload)}>
        Add
      </button>
    </>
  );
};
