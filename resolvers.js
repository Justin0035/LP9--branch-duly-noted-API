import cuid from "cuid";

const savedNotes = [];

export default {
  Mutation: {
    // Created Notes
    createNote(_, args) {
      const { note } = args;
      const newNote = { ...note };

      if (!newNote.id) {
        newNote.id = cuid();
      }

      if (!newNote.createdAt) {
        const now = new Date();
        newNote.createdAt = now.toISOString();
      }

      if (typeof newNote.archived !== "boolean") {
        newNote.archived = false;
      }

      savedNotes.push(newNote);

      return newNote;
    },
    // Deleted Notes
    deletedNote(_, args) {
      const noteIndex = savedNotes.findIndex((note) => note.id === args.id);

      if (noteIndex === -1) {
        throw new Error("No note found with that ID");
      }
      // Grabs Notes and Store in deletedNote
      const deletedNote = savedNotes[noteIndex];
      savedNotes.splice(noteIndex, 1);

      return deletedNote;
    },
    // Updated Notes
    updatedNote(_, args) {
      const foundNote = savedNotes.find((note) => note.id === args.id);

      if (!foundNote) {
        throw new Error("No note found with that ID");
      }
      // Checks if true or false
      if (typeof args.note.archived === "boolean") {
        foundNote.archived = args.note.archived;
      }
      // Update if valid text
      if (typeof args.note.text === "string") {
        foundNote.text = args.note.text;
      }
      // return updated note
      return foundNote;
    }
  },

  Query: {
    note(_, args) {
      return savedNotes.find((note) => note.id === args.id) || null;
    },
    // With includeArchived argument will show archived notes when set to true
    notes(_, args) {
      if (args?.includeArchived === true) {
        return savedNotes;
      }
      // return all unarchived notes
      return savedNotes.filter((note) => note.archived === false);
    }
  }
};
