import mongoose, { Schema, Model } from "mongoose";
import {
  INotification,
  NotificationContent,
  NotificationType,
  RecipientType,
} from "@a_donde_vamos/shared-types";

const NotificationContentSchema = new Schema<NotificationContent>(
  {
    title: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    actionText: { type: String, trim: true },
    actionUrl: { type: String, trim: true },
    imageUrl: { type: String, trim: true },
    data: { type: Schema.Types.Mixed },
  },
  { _id: false },
);

const NotificationSchema = new Schema<INotification>(
  {
    recipientId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    recipientType: {
      type: String,
      enum: Object.values(RecipientType),
      required: true,
    },
    type: {
      type: String,
      enum: Object.values(NotificationType),
      required: true,
    },
    content: {
      type: NotificationContentSchema,
      required: true,
    },
    isRead: {
      type: Boolean,
      required: true,
      default: false,
    },
    readAt: {
      type: Date,
    },
    sentAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
    },
    priority: {
      type: String,
      enum: ["low", "normal", "high", "urgent"],
      required: true,
      default: "normal",
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
NotificationSchema.index({ recipientId: 1, recipientType: 1 });
NotificationSchema.index({ isRead: 1 });
NotificationSchema.index({ sentAt: -1 });
NotificationSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

NotificationSchema.statics.findUnreadByRecipient = function (
  recipientId: string,
  recipientType: RecipientType,
) {
  return this.find({
    recipientId,
    recipientType,
    isRead: false,
  }).sort({ sentAt: -1 });
};

export interface INotificationStatics {
  findUnreadByRecipient(
    recipientId: string,
    recipientType: RecipientType,
  ): Promise<INotification[]>;
}

export type NotificationModel = Model<INotification, {}, {}> &
  INotificationStatics;

export default (mongoose.models.Notification as NotificationModel) ||
  (mongoose.model<INotification, NotificationModel>(
    "Notification",
    NotificationSchema,
  ) as NotificationModel);
