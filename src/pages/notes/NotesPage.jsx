import { useState } from "react";

import { Plus } from "lucide-react";

import toast from "react-hot-toast";

import Button from "../../components/ui/Button";

import Modal from "../../components/shared/Modal";

import NoteCard from "../../components/notes/NoteCard";

import NoteForm from "../../components/notes/NoteForm";

import NotesSearch from "../../components/notes/NotesSearch";

import EmptyNotes from "../../components/notes/EmptyNotes";

import useLocalStorage from "../../hooks/useLocalStorage";

function NotesPage() {

  const [notes, setNotes] =
    useLocalStorage(
      "notes",
      []
    );

  const [search, setSearch] =
    useState("");

  const [isOpen, setIsOpen] =
    useState(false);

  const [editingNote,
    setEditingNote] =
    useState(null);

  // ADD NOTE
  const addNote = (note) => {

    setNotes([
      note,
      ...notes,
    ]);

    toast.success(
      "Note created"
    );

    setIsOpen(false);
  };

  // UPDATE NOTE
  const updateNote = (
    updatedNote
  ) => {

    setNotes(
      notes.map((note) =>
        note.id === updatedNote.id
          ? updatedNote
          : note
      )
    );

    toast.success(
      "Note updated"
    );

    setEditingNote(null);

    setIsOpen(false);
  };

  // DELETE NOTE
  const deleteNote = (id) => {

    setNotes(
      notes.filter(
        (note) =>
          note.id !== id
      )
    );

    toast.success(
      "Note deleted"
    );
  };

  // PIN NOTE
  const togglePin = (id) => {

    setNotes(
      notes.map((note) =>
        note.id === id
          ? {
              ...note,
              pinned:
                !note.pinned,
            }
          : note
      )
    );
  };

  // EDIT NOTE
  const editNote = (note) => {

    setEditingNote(note);

    setIsOpen(true);
  };

  // SEARCH FILTER
  const filteredNotes =
    notes.filter((note) =>
      note.title
        .toLowerCase()
        .includes(
          search.toLowerCase()
        )
    );

  // SORT PINNED FIRST
  const sortedNotes =
    [...filteredNotes].sort(
      (a, b) =>
        b.pinned - a.pinned
    );

  return (
    <div className="space-y-8">

      {/* HEADER */}
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

        <div>

          <h1 className="text-4xl font-black tracking-tight">
            Notes Workspace
          </h1>

          <p className="mt-2 text-zinc-400">
            Capture ideas, AI prompts, workflows, and productivity insights.
          </p>

        </div>

        <Button
          onClick={() => {

            setEditingNote(null);

            setIsOpen(true);
          }}
          className="gap-2"
        >

          <Plus size={18} />

          New Note

        </Button>

      </div>

      {/* SEARCH */}
      <NotesSearch
        search={search}
        setSearch={setSearch}
      />

      {/* NOTES */}
      {sortedNotes.length === 0 ? (

        <EmptyNotes />

      ) : (

        <div className="columns-1 gap-6 space-y-6 md:columns-2 xl:columns-3">

          {sortedNotes.map(
            (note) => (

              <div
                key={note.id}
                className="break-inside-avoid"
              >

                <NoteCard
                  note={note}
                  onDelete={
                    deleteNote
                  }
                  onEdit={
                    editNote
                  }
                  onPin={
                    togglePin
                  }
                />

              </div>
            )
          )}

        </div>
      )}

      {/* MODAL */}
      <Modal
        isOpen={isOpen}
        onClose={() => {

          setIsOpen(false);

          setEditingNote(null);
        }}
      >

        <div className="mb-6">

          <h2 className="text-2xl font-bold">

            {editingNote
              ? "Edit Note"
              : "Create Note"}

          </h2>

          <p className="mt-2 text-zinc-400">

            {editingNote
              ? "Update your productivity note"
              : "Organize ideas beautifully"}

          </p>

        </div>

        <NoteForm
          addNote={addNote}
          editNote={editingNote}
          updateNote={updateNote}
        />

      </Modal>

    </div>
  );
}

export default NotesPage;