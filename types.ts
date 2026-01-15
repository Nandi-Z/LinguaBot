
export enum ContentType {
  BLOG = 'BLOG',
  SOCIAL = 'SOCIAL',
  IMAGE = 'IMAGE',
  TRANSLATION = 'TRANSLATION'
}

export interface ContentItem {
  id: string;
  title: string;
  type: ContentType;
  content: string; // Text content or Image Base64
  prompt: string;
  createdAt: number;
  metadata?: {
    tags?: string[];
    language?: string;
    model?: string;
  };
}

export interface GenerationState {
  isLoading: boolean;
  error: string | null;
  result: string | null;
}
