function TaskFilters({
  filter,
  setFilter,
}) {

  const filters = [
    "All",
    "Pending",
    "Completed",
  ];

  return (
    <div className="flex flex-wrap gap-3">

      {filters.map((item) => (

        <button
          key={item}
          onClick={() =>
            setFilter(item)
          }
          className={`rounded-2xl px-5 py-2 text-sm font-medium transition-all ${
            filter === item
              ? "bg-indigo-600 text-white"
              : "bg-zinc-900 text-zinc-400 hover:bg-zinc-800"
          }`}
        >

          {item}

        </button>
      ))}

    </div>
  );
}

export default TaskFilters;