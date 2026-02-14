import { api } from "../services/api";

export default ({ task, reload }) => (
  <div>
    {task.title}
    <select
      value={task.status}
      onChange={(e) =>
        api.put(`/tasks/${task._id}`, { status: e.target.value }).then(reload)
      }
    >
      <option>Pending</option>
      <option>In-Progress</option>
      <option>Completed</option>
    </select>
    <button onClick={() => api.delete(`/tasks/${task._id}`).then(reload)}>
      ❌
    </button>
  </div>
);
