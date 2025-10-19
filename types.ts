
export interface ImageFile {
  data: string; // base64 encoded string
  mimeType: string;
}

export interface GeneratedCaptions {
  caption: string;
  hashtags: string[];
}
