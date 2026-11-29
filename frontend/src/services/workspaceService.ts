
import api from "./api";
import type { Workspace } from "../types/workspace";

export interface WorkspaceRequest {
  name: string;
  description: string;
}

export async function getWorkspaces(): Promise<Workspace[]> {
  const response = await api.get<Workspace[]>("/api/workspaces");
  return response.data;
}

export async function createWorkspace(
  data: WorkspaceRequest
): Promise<Workspace> {
  const response = await api.post<Workspace>("/api/workspaces", data);
  return response.data;
}

export async function getWorkspaceById(
  workspaceId: number
): Promise<Workspace> {
  const response = await api.get<Workspace>(
    `/api/workspaces/${workspaceId}`
  );

  return response.data;
}