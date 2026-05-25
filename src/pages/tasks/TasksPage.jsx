import { useState } from "react";

import { Plus } from "lucide-react";

import toast from "react-hot-toast";

import Button from "../../components/ui/Button";

import TaskCard from "../../components/tasks/TaskCard";

import TaskForm from "../../components/tasks/TaskForm";

import TaskFilters from "../../components/tasks/TaskFilters";

import EmptyTasks from "../../components/tasks/EmptyTasks";

import TaskStats from "../../components/tasks/TaskStats";

import Modal from "../../components/shared/Modal";

import useLocalStorage from "../../hooks/useLocalStorage";

function TasksPage() {

  const [tasks, setTasks] =
    useLocalStorage(
      "tasks",
      []
    );

  const [filter, setFilter] =
    useState("All");

  const [isOpen, setIsOpen] =
    useState(false);

  const [editingTask, setEditingTask] =
    useState(null);

  // CREATE TASK
  const addTask = (task) => {

    const newTask = {
      ...task,
      id: Date.now(),
      completed: false,
    };

    setTasks([
      newTask,
      ...tasks,
    ]);

    toast.success(
      "Task created successfully"
    );

    setIsOpen(false);
  };

  // UPDATE TASK
  const updateTask = (
    updatedTask
  ) => {

    setTasks(
      tasks.map((task) =>
        task.id === updatedTask.id
          ? updatedTask
          : task
      )
    );

    toast.success(
      "Task updated successfully"
    );

    setEditingTask(null);

    setIsOpen(false);
  };

  // DELETE TASK
  const deleteTask = (id) => {

    setTasks(
      tasks.filter(
        (task) =>
          task.id !== id
      )
    );

    toast.success(
      "Task deleted"
    );
  };

  // TOGGLE COMPLETE
  const toggleTask = (id) => {

    setTasks(
      tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              completed:
                !task.completed,
            }
          : task
      )
    );
  };

  // EDIT TASK
  const editTask = (task) => {

    setEditingTask({
      ...task,
    });

    setIsOpen(true);
  };

  // FILTER TASKS
  const filteredTasks =
    filter === "All"
      ? tasks
      : filter === "Completed"
      ? tasks.filter(
          (task) =>
            task.completed
        )
      : tasks.filter(
          (task) =>
            !task.completed
        );

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-black tracking-tight">
            Tasks
          </h1>

          <p className="mt-2 text-zinc-400">
            Organize, prioritize, and track your productivity workflow.
          </p>

        </div>

        <Button
          onClick={() => {

            setEditingTask(null);

            setIsOpen(true);
          }}
          className="gap-2"
        >

          <Plus size={18} />

          New Task

        </Button>

      </div>

      {/* STATS */}
      <TaskStats
        tasks={tasks}
      />

      {/* FILTERS */}
      <TaskFilters
        filter={filter}
        setFilter={setFilter}
      />

      {/* TASK GRID */}
      {filteredTasks.length === 0 ? (

        <EmptyTasks />

      ) : (

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">

          {filteredTasks.map(
            (task) => (

              <TaskCard
                key={task.id}
                task={task}
                onDelete={
                  deleteTask
                }
                onEdit={
                  editTask
                }
                onToggle={
                  toggleTask
                }
              />
            )
          )}

        </div>
      )}

      {/* MODAL */}
      <Modal
        isOpen={isOpen}
        onClose={() => {

          setIsOpen(false);

          setEditingTask(null);
        }}
      >

        <div className="mb-6">

          <h2 className="text-2xl font-bold">

            {editingTask
              ? "Edit Task"
              : "Create Task"}

          </h2>

          <p className="mt-2 text-zinc-400">

            {editingTask
              ? "Update your productivity workflow"
              : "Create and manage your workflow smarter"}

          </p>

        </div>

        <TaskForm
          addTask={addTask}
          editTask={editingTask}
          updateTask={updateTask}
        />

      </Modal>

    </div>
  );
}

export default TasksPage;