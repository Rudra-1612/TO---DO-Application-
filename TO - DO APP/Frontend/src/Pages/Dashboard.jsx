import useTasks from "../hooks/useTasks";
import TaskForm from "../components/TaskForm";
import TaskItem from "../components/TaskItem";

export default () => {
  const { tasks, load } = useTasks();
  return (
    <>
      <TaskForm reload={load} />
      {tasks.map((t) => (
        <TaskItem key={t._id} task={t} reload={load} />
      ))}
    </>
  );
};
