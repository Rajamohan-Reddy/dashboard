import {
  useEffect,
  useState,
} from "react";

import Button from "../ui/Button";

function TaskForm({
  addTask,
  editTask,
  updateTask,
}) {

  const initialState = {
    title: "",
    description: "",
    priority: "Medium",
    date: "",
  };

  const [task,
    setTask] =
    useState(initialState);

  /* AUTO FILL EDIT DATA */
  useEffect(() => {

    if (editTask) {

      setTask({
        id: editTask.id,
        title: editTask.title || "",
        description:
          editTask.description || "",
        priority:
          editTask.priority || "Medium",
        date: editTask.date || "",
        completed:
          editTask.completed || false,
      });

    } else {

      setTask(initialState);
    }

  }, [editTask]);

  const handleChange = (e) => {

    setTask({
      ...task,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !task.title.trim()
    ) return;

    if (editTask) {

      updateTask(task);

    } else {

      addTask({
        ...task,
        id: Date.now(),
        completed: false,
      });
    }

    setTask(initialState);
  };

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="card mb-6 space-y-5 p-5"
    >

      {/* TOP ROW */}
      <div className="grid gap-4 lg:grid-cols-2">

        {/* TITLE */}
        <div>

          <label className="mb-2 block text-sm font-medium">

            Task Title

          </label>

          <input
            type="text"
            name="title"
            placeholder="Design dashboard UI"
            value={task.title}
            onChange={handleChange}
            className="input"
          />

        </div>

        {/* PRIORITY */}
        <div>

          <label className="mb-2 block text-sm font-medium">

            Priority

          </label>

          <select
  name="priority"
  value={task.priority}
  onChange={handleChange}
  className="
    input
    appearance-none
    bg-[#18181b]
    text-white
  "
>

           <option value="Low" className="bg-[#18181b] text-white">
  Low
</option>

<option value="Medium" className="bg-[#18181b] text-white">
  Medium
</option>

<option value="High" className="bg-[#18181b] text-white">
  High
</option>

          </select>

        </div>

      </div>

      {/* DESCRIPTION */}
      <div>

        <label className="mb-2 block text-sm font-medium">

          Description

        </label>

        <textarea
          name="description"
          rows="3"
          placeholder="Write task details..."
          value={task.description}
          onChange={handleChange}
          className="input resize-none"
        />

      </div>

      {/* FOOTER */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">

        {/* DATE */}
        <div className="w-full lg:max-w-[220px]">

          <label className="mb-2 block text-sm font-medium">

            Due Date

          </label>

          <input
            type="date"
            name="date"
            value={task.date}
            onChange={handleChange}
            className="input"
          />

        </div>

        {/* BUTTON */}
        <Button
          className="lg:px-8"
        >

          {editTask
            ? "Update Task"
            : "Create Task"}

        </Button>

      </div>

    </form>
  );
}

export default TaskForm;