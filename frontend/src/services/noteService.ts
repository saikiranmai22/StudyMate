
import api from "./api";

import type {
  Note,
  CreateNoteRequest,
  UpdateNoteRequest,
} from "../types/note";

export async function getNotes(
  workspaceId: number
): Promise<Note[]> {
  const response = await api.get<Note[]>(
    `/api/workspaces/${workspaceId}/notes`
  );

  return response.data;
}

export async function getNote(
  noteId: number
): Promise<Note> {
  const response = await api.get<Note>(
    `/api/notes/${noteId}`
  );

  return response.data;
}

export async function createNote(
  workspaceId: number,
  data: CreateNoteRequest
): Promise<Note> {
  const response = await api.post<Note>(
    `/api/workspaces/${workspaceId}/notes`,
    data
  );

  return response.data;
}

export async function updateNote(
  noteId: number,
  data: UpdateNoteRequest
): Promise<Note> {
  const response = await api.put<Note>(
    `/api/notes/${noteId}`,
    data
  );

  return response.data;
}

export async function deleteNote(
  noteId: number
): Promise<void> {
  await api.delete(`/api/notes/${noteId}`);
}

export async function saveAiResponseAsNote(
  messageId: number,
  title: string
): Promise<Note> {
  const response = await api.post<Note>(
    `/api/messages/${messageId}/save-note`,
    null,
    {
      params: { title },
    }
  );

  return response.data;
}
