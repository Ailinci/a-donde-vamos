import mongoose, { Schema, Model } from "mongoose";
import { IGroupVote, VoteType } from "@a_donde_vamos/shared-types";

const GroupVoteSchema = new Schema<IGroupVote>(
  {
    groupPlanningId: {
      type: Schema.Types.ObjectId,
      ref: "GroupPlanning",
      required: true,
      index: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    establishmentId: {
      type: Schema.Types.ObjectId,
      ref: "Establishment",
      required: true,
    },
    voteType: {
      type: String,
      enum: Object.values(VoteType),
      required: true,
    },
    comment: {
      type: String,
      trim: true,
    },
    votedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
GroupVoteSchema.index(
  { groupPlanningId: 1, userId: 1, establishmentId: 1 },
  { unique: true },
);
GroupVoteSchema.index({ userId: 1 });
GroupVoteSchema.index({ establishmentId: 1 });

GroupVoteSchema.statics.findByPlanning = function (groupPlanningId: string) {
  return this.find({ groupPlanningId }).populate("userId establishmentId");
};

export interface IGroupVoteStatics {
  findByPlanning(groupPlanningId: string): Promise<IGroupVote[]>;
}

export type GroupVoteModel = Model<IGroupVote, {}, {}> & IGroupVoteStatics;

export default (mongoose.models.GroupVote as GroupVoteModel) ||
  (mongoose.model<IGroupVote, GroupVoteModel>(
    "GroupVote",
    GroupVoteSchema,
  ) as GroupVoteModel);
