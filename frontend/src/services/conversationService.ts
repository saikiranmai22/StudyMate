import api from "./api";
import type {
  Conversation,
  CreateConversationRequest,
} from "../types/conversation";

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