export interface Document {
  id: number;
  originalFilename: string;
  fileSizeBytes: number;
  pageCount: number | null;
  status: string;
  createdAt: string;
}