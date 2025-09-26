import mongoose, { Schema, Model } from "mongoose";
import { IMedia, MediaEntityType } from "@a_donde_vamos/shared-types";

const MediaSchema = new Schema<IMedia>(
  {
    entityType: {
      type: String,
      enum: Object.values(MediaEntityType),
      required: true,
    },
    entityId: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    imageUrl: {
      type: String,
      required: true,
    },
    caption: {
      type: String,
      trim: true,
    },
    uploadedBy: {
      type: Schema.Types.ObjectId,
      required: true,
    },
    fileType: {
      type: String,
      required: true,
    },
    fileSize: {
      type: Number,
      required: true,
      min: 0,
    },
    uploadedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ["active", "deleted", "hidden"],
      required: true,
      default: "active",
    },
    metadata: {
      width: { type: Number, min: 0 },
      height: { type: Number, min: 0 },
      altText: { type: String, trim: true },
      tags: [{ type: String, trim: true }],
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
MediaSchema.index({ entityType: 1, entityId: 1 });
MediaSchema.index({ uploadedBy: 1 });
MediaSchema.index({ status: 1 });
MediaSchema.index({ uploadedAt: -1 });

MediaSchema.statics.findByEntity = function (
  entityType: MediaEntityType,
  entityId: string,
) {
  return this.find({
    entityType,
    entityId,
    status: "active",
  }).sort({ uploadedAt: -1 });
};

MediaSchema.statics.findByUploader = function (uploadedBy: string) {
  return this.find({
    uploadedBy,
    status: "active",
  }).sort({ uploadedAt: -1 });
};

export interface IMediaStatics {
  findByEntity(
    entityType: MediaEntityType,
    entityId: string,
  ): Promise<IMedia[]>;
  findByUploader(uploadedBy: string): Promise<IMedia[]>;
}

export type MediaModel = Model<IMedia, {}, {}> & IMediaStatics;

export default (mongoose.models.Media as MediaModel) ||
  (mongoose.model<IMedia, MediaModel>("Media", MediaSchema) as MediaModel);
