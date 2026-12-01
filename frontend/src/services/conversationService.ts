import api from "./api";
import type {
  Conversation,
  CreateConversationRequest,
  Message,
} from "../types/conversation";
import { saveAiResponseAsNote } from "../services/noteService";
export async function getConversations(
  workspaceId: number
): Promise<Conversation[]> {
  const response = await api.get<Conversation[]>(
    `/api/workspaces/${workspaceId}/conversations`
  );

  return response.data;
}

export async function createConversation(
  workspaceId: number,
  data: CreateConversationRequest
): Promise<Conversation> {
  const response = await api.post<Conversation>(
    `/api/workspaces/${workspaceId}/conversations`,
    data
  );

  return response.data;
}

export async function getMessages(
  conversationId: number
): Promise<Message[]> {
  const response = await api.get<Message[]>(
    `/api/conversations/${conversationId}/messages`
  );

  return response.data;
}

export async function sendMessage(
  conversationId: number,
  question: string
): Promise<Message> {
  const response = await api.post<Message>(
    `/api/conversations/${conversationId}/messages`,
    {
      question,
      topK: 5,
    }
  );

  return response.data;
}

export async function deleteConversation(
  conversationId: number
): Promise<void> {
  await api.delete(`/api/conversations/${conversationId}`);
}