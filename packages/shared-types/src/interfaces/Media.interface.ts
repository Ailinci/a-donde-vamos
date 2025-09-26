import { BaseEntityWithTimestamp, MongoId } from "./common";
import { MediaEntityType } from "../enums";

export interface IMedia extends BaseEntityWithTimestamp {
  entityType: MediaEntityType;
  entityId: MongoId;
  imageUrl: string;
  caption?: string;
  uploadedBy: MongoId;
  fileType: string;
  fileSize: number;
  uploadedAt: Date;
  status: "active" | "deleted" | "hidden";
  metadata?: {
    width?: number;
    height?: number;
    altText?: string;
    tags?: string[];
  };
}
