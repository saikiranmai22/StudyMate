import api from "./api";
import type { Document } from "../types/document";

export async function getDocuments(
  workspaceId: number
): Promise<Document[]> {
  const response = await api.get<Document[]>(
    `/api/workspaces/${workspaceId}/documents`
  );

  return response.data;
}

export async function uploadDocument(
  workspaceId: number,
  file: File,
  onProgress?: (progress: number) => void
): Promise<Document> {
  const formData = new FormData(); //packages the file as a multipart request, which matches your Spring Boot request

  formData.append("file", file);

  const response = await api.post<Document>(
    `/api/workspaces/${workspaceId}/documents`,
    formData,
    {
      onUploadProgress: (event) => {
        if (event.total) {
          const progress = Math.round(
            (event.loaded * 100) / event.total
          );

          onProgress?.(progress);
        }
      },
    }
  );

  return response.data;
}