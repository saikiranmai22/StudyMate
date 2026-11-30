export interface ConversationDocument {
  id: number;
  originalFilename: string;
  status: string;
}

export interface Conversation {
  id: number;
  title: string;
  createdAt: string;
  updatedAt: string;
  messageCount: number;
  selectedDocuments: ConversationDocument[];
}

export interface CreateConversationRequest {
  title?: string;
  documentIds: number[];
}

export interface ChatSource {
  chunkId: number;
  documentId: number;
  documentName: string;
  pageStart: number;
  pageEnd: number;
  similarityScore: number;
}

export interface Message {
  id: number;
  role: "USER" | "ASSISTANT";
  content: string;
  sources?: ChatSource[] | null;
  createdAt: string;
}