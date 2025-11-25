export enum InspirationStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED'
}

export enum MediaType {
  IMAGE = 'IMAGE',
  VIDEO = 'VIDEO'
}

export interface InspirationItem {
  id: string;
  title: string;
  description: string;
  sourceUrl: string; // The URL of the platform source (e.g., Pinterest link)
  platform: string; // e.g., 'Pinterest', 'Instagram'
  mediaType: MediaType;
  mediaContent: string; // Base64 or URL of the inspiration image
  status: InspirationStatus;
  finishedWorkContent?: string; // Base64 of the user's finished work
  completedAt?: number;
  createdAt: number;
  tags?: string[];
}

export interface Stats {
  total: number;
  completed: number;
  pending: number;
}