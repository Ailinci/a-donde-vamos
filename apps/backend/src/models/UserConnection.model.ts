import mongoose, { Schema, Model } from "mongoose";
import { IUserConnection } from "@a_donde_vamos/shared-types";

const UserConnectionSchema = new Schema<IUserConnection>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    friendId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    status: {
      type: String,
      required: true,
    },
    requestedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    acceptedAt: {
      type: Date,
    },
    requestedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
UserConnectionSchema.index({ userId: 1, friendId: 1 }, { unique: true });
UserConnectionSchema.index({ status: 1 });

UserConnectionSchema.statics.findByUser = function (userId: string) {
  return this.find({
    $or: [{ userId }, { friendId: userId }],
  }).populate("userId friendId");
};

export interface IUserConnectionStatics {
  findByUser(userId: string): Promise<IUserConnection[]>;
}

export type UserConnectionModel = Model<IUserConnection, {}, {}> &
  IUserConnectionStatics;

export default (mongoose.models.UserConnection as UserConnectionModel) ||
  (mongoose.model<IUserConnection, UserConnectionModel>(
    "UserConnection",
    UserConnectionSchema,
  ) as UserConnectionModel);
