export interface MediaItem {
  id: string;
  name: string;
  mediaType: "IMAGE" | "VIDEO" | "MARQUEE" | "URL";
  duration: number;
  permanent: boolean;
  fileSize?: string;
  extension: string;
  tags?: string;
  path: string;
  thumbnailPath?: string;
  durationFormatted: string;
}

export enum MediaTypeEnum {
  IMAGE = "IMAGE",
  VIDEO = "VIDEO",
  AUDIO = "AUDIO",
  URL = "URL",
  MARQUEE = "MARQUEE",
  RSS = "RSS",
  STREAM = "STREAM",
  MEDIAMAKER = "MEDIAMAKER",
  PIXPLORE = "PIXPLORE",
}
