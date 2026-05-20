export interface Topic {
  id: string; // unique ID
  titleKn: string;
  titleEn: string;
  category: "basics" | "daywise" | "yearly" | "why" | "scripture" | "faq";
  day?: number; // for daywise, e.g. 1 to 13
  estimatedReading: number; // in minutes
  briefKn: string;
  briefEn: string;
  
  // Rich content
  sloka?: {
    sanskrit: string;
    transliteration: string;
    translationKn: string;
    translationEn: string;
    meaningKn: string;
    meaningEn: string;
  };
  
  overviewKn: string;
  overviewEn: string;
  procedureKn?: string;
  procedureEn?: string;
  materialsKn?: string[];
  materialsEn?: string[];
  whyKn: string;
  whyEn: string;
  sourceKn: string;
  sourceEn: string;
  regionalVariationsKn?: string;
  regionalVariationsEn?: string;
  notesKn?: string;
  notesEn?: string;
  
  // Priest / Pujari POV additions
  priestStepsKn?: string[];
  priestStepsEn?: string[];
  priestMantras?: {
    titleKn: string;
    titleEn: string;
    sanskrit: string;
    transliteration: string;
    actionKn: string;
    actionEn: string;
  }[];
}

export type BrahminTradition =
  | "Smartha (General)"
  | "Madhwa"
  | "Havyaka"
  | "Iyer"
  | "Iyengar"
  | "Kota Brahmin"
  | "Shivalli"
  | "Sankethi"
  | "Deshastha"
  | "Kannada Smartha"
  | "Others";

export interface Bookmark {
  topicId: string;
  createdAt: number;
}

export interface UserNote {
  topicId: string;
  noteText: string;
  updatedAt: number;
}

export interface Highlight {
  topicId: string;
  text: string;
  createdAt: number;
}

export interface ChatMessage {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: number;
}

export interface ReadingState {
  currentTopicId: string;
  progress: Record<string, number>; // topicId -> scroll progress percentage or completion
  lastReadTime: number;
}

export interface PriestBooking {
  id: string;
  yajamanaName: string;
  yajamanaPhone: string;
  gotra: string;
  ancestorName?: string;
  ritualType: string;
  dateString: string;
  timeString: string;
  notes: string;
  dakshinaAmount: string;
  materialsComplete: boolean;
  status: "Scheduled" | "Materials Packed" | "Ritual Done" | "Dakshina Received";
  createdAt: number;
}

