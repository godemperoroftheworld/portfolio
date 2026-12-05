import type { IconSvg } from "../../utils/icons";
import type { LinkedItem } from "@src/utils/list.ts";

export interface TimelineLocation {
  lat: number;
  lng: number;
  zoom?: number;
}

export interface TimelineEvent {
  id: string;
  title: string;
  icon: IconSvg | null;
  dateLabel: string;
  location: TimelineLocation | null;
  description?: string;
}

export type LinkedEvent = LinkedItem<TimelineEvent>;
