import { BaseEntityWithTimestamp, MongoId } from "./common";
import { NotificationType, RecipientType } from "../enums";

export interface NotificationContent {
  title: string;
  message: string;
  actionText?: string;
  actionUrl?: string;
  imageUrl?: string;
  data?: Record<string, any>;
}

export interface INotification extends BaseEntityWithTimestamp {
  recipientId: MongoId;
  recipientType: RecipientType;
  type: NotificationType;
  content: NotificationContent;
  isRead: boolean;
  readAt?: Date;
  sentAt: Date;
  expiresAt?: Date;
  priority: "low" | "normal" | "high" | "urgent";
}
