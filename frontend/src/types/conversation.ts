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