import {
  useEffect,
  useState,
} from "react";

import Button from "../ui/Button";

function NoteForm({
  addNote,
  editNote,
  updateNote,
}) {

  const initialState = {
    title: "",
    content: "",
    category: "Personal",
    color: "violet",
  };

  const [note,
    setNote] =
    useState(initialState);

  useEffect(() => {

    if (editNote) {

      setNote(editNote);

    } else {

      setNote(initialState);
    }

  }, [editNote]);

  const handleChange = (e) => {

    setNote({
      ...note,
      [e.target.name]:
        e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    if (
      !note.title.trim()
    ) return;

    if (editNote) {

      updateNote(note);

    } else {

      addNote({
        ...note,
        id: Date.now(),
        pinned: false,
        date:
          new Date().toLocaleDateString(),
      });
    }

    setNote(initialState);
  };

  const colors = [
    "violet",
    "emerald",
    "orange",
    "blue",
  ];

  return (
    <form
      onSubmit={
        handleSubmit
      }
      className="space-y-5"
    >

      {/* TITLE */}
      <div>

        <label className="mb-2 block text-sm font-medium">

          Note Title

        </label>

        <input
          type="text"
          name="title"
          value={note.title}
          onChange={handleChange}
          placeholder="Enter note title"
          className="input"
        />

      </div>

      {/* CONTENT */}
      <div>

        <label className="mb-2 block text-sm font-medium">

          Content

        </label>

        <textarea
          name="content"
          rows="5"
          value={note.content}
          onChange={handleChange}
          placeholder="Write your ideas..."
          className="input resize-none"
        />

      </div>

      {/* GRID */}
      <div className="grid gap-5 md:grid-cols-2">

        {/* CATEGORY */}
        <div>

          <label className="mb-2 block text-sm font-medium">

            Category

          </label>

          <select
            name="category"
            value={note.category}
            onChange={handleChange}
            className="input bg-[#18181b]"
          >

            <option>
              Personal
            </option>

            <option>
              Work
            </option>

            <option>
              Ideas
            </option>

            <option>
              AI
            </option>

          </select>

        </div>

        {/* COLOR */}
        <div>

          <label className="mb-2 block text-sm font-medium">

            Note Color

          </label>

          <div className="flex items-center gap-3">

            {colors.map((color) => (

              <button
                key={color}
                type="button"
                onClick={() =>
                  setNote({
                    ...note,
                    color,
                  })
                }
                className={`
                  h-10 w-10 rounded-full border-2 transition-all

                  ${
                    note.color === color
                      ? "scale-110 border-white"
                      : "border-transparent"
                  }

                  ${
                    color === "violet"
                      ? "bg-violet-500"
                      : color === "emerald"
                      ? "bg-emerald-500"
                      : color === "orange"
                      ? "bg-orange-500"
                      : "bg-sky-500"
                  }
                `}
              />
            ))}

          </div>

        </div>

      </div>

      <Button className="w-full">

        {editNote
          ? "Update Note"
          : "Create Note"}

      </Button>

    </form>
  );
}

export default NoteForm;