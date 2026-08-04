import { createContext, useState, useEffect } from "react";
import BACKEND_URL from "../api/url";

export const NoteContext = createContext();

export const NoteProvider = ({ children }) => {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Fetch all notes from backend
  const getNotes = async () => {
    try {
      setLoading(true);
      const response = await BACKEND_URL.get("/get-notes");
      setNotes(response.data);
    } catch (error) {
      console.error("Error fetching notes:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getNotes();
  }, []);

  // 2. Create a new note
  const createNote = async (note) => {
    try {
      const res = await BACKEND_URL.post("/create-note", note);
      setNotes([res.data, ...notes]);
    } catch (error) {
      console.error("Error creating note:", error);
    }
  };

  // 3. Update an existing note
  const updateNote = async (id, updateNoteData) => {
    try {
      const res = await BACKEND_URL.put(`/update-note/${id}`, updateNoteData);
      setNotes(notes.map((note) => (note._id === id ? res.data : note)));
    } catch (error) {
      console.error("Error updating note:", error);
    }
  };

  // 4. Delete a note
  const deleteNote = async (id) => {
    try {
      await BACKEND_URL.delete(`/delete-note/${id}`);
      setNotes(notes.filter((note) => note._id !== id));
    } catch (error) {
      console.error("Error deleting note:", error);
    }
  };

  
  return (
    <NoteContext.Provider value={{ notes, loading, createNote, updateNote, deleteNote }}>
      {children}
    </NoteContext.Provider>
  );
};