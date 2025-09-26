import mongoose, { Schema, Model } from "mongoose";
import {
  IUserInteraction,
  InteractionMetadata,
  InteractionType,
} from "@a_donde_vamos/shared-types";

const InteractionMetadataSchema = new Schema<InteractionMetadata>(
  {
    source: { type: String, trim: true },
    referrer: { type: String, trim: true },
    userAgent: { type: String, trim: true },
    deviceType: {
      type: String,
      enum: ["mobile", "tablet", "desktop"],
    },
    searchQuery: { type: String, trim: true },
    filters: { type: Schema.Types.Mixed },
  },
  { _id: false },
);

const UserInteractionSchema = new Schema<IUserInteraction>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    establishmentId: {
      type: Schema.Types.ObjectId,
      ref: "Establishment",
      required: true,
    },
    interactionType: {
      type: String,
      enum: Object.values(InteractionType),
      required: true,
    },
    metadata: {
      type: InteractionMetadataSchema,
      required: true,
    },
    timestamp: {
      type: Date,
      required: true,
      default: Date.now,
    },
    sessionId: {
      type: String,
      required: true,
      index: true,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
UserInteractionSchema.index({ userId: 1, establishmentId: 1 });
UserInteractionSchema.index({ interactionType: 1 });
UserInteractionSchema.index({ timestamp: -1 });

UserInteractionSchema.statics.findByUser = function (userId: string) {
  return this.find({ userId }).sort({ timestamp: -1 });
};

export interface IUserInteractionStatics {
  findByUser(userId: string): Promise<IUserInteraction[]>;
}

export type UserInteractionModel = Model<IUserInteraction, {}, {}> &
  IUserInteractionStatics;

export default (mongoose.models.UserInteraction as UserInteractionModel) ||
  (mongoose.model<IUserInteraction, UserInteractionModel>(
    "UserInteraction",
    UserInteractionSchema,
  ) as UserInteractionModel);
