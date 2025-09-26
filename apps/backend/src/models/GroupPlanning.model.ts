import mongoose, { Schema, Model } from "mongoose";
import {
  IGroupPlanning,
  RestaurantOption,
  PlanningParticipant,
  GroupPlanningStatus,
} from "@a_donde_vamos/shared-types";

const RestaurantOptionSchema = new Schema<RestaurantOption>(
  {
    establishmentId: {
      type: Schema.Types.ObjectId,
      ref: "Establishment",
      required: true,
    },
    proposedBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    proposedAt: {
      type: Date,
      required: true,
    },
    reason: {
      type: String,
      trim: true,
    },
    votes: {
      upvotes: { type: Number, required: true },
      downvotes: { type: Number, required: true },
      neutrals: { type: Number, required: true },
    },
  },
  { _id: true },
);

const PlanningParticipantSchema = new Schema<PlanningParticipant>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String,
      enum: ["invited", "confirmed", "declined", "maybe"],
      required: true,
    },
    respondedAt: {
      type: Date,
    },
    canVote: {
      type: Boolean,
      required: true,
    },
  },
  { _id: false },
);

const GroupPlanningSchema = new Schema<IGroupPlanning>(
  {
    groupId: {
      type: Schema.Types.ObjectId,
      ref: "Group",
      required: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    proposedDate: {
      type: Date,
    },
    proposedTime: {
      type: String,
    },
    restaurantOptions: [RestaurantOptionSchema],
    selectedEstablishment: {
      type: Schema.Types.ObjectId,
      ref: "Establishment",
    },
    participants: [PlanningParticipantSchema],
    votingDeadline: {
      type: Date,
    },
    status: {
      type: String,
      enum: Object.values(GroupPlanningStatus),
      required: true,
      default: GroupPlanningStatus.PLANNING,
    },
    finalDecision: {
      decidedAt: { type: Date },
      decidedBy: { type: Schema.Types.ObjectId, ref: "User" },
      reason: { type: String },
    },
  },
  {
    timestamps: true,
  },
);

GroupPlanningSchema.index({ groupId: 1 });
GroupPlanningSchema.index({ createdBy: 1 });
GroupPlanningSchema.index({ status: 1 });
GroupPlanningSchema.index({ votingDeadline: 1 });

GroupPlanningSchema.statics.findActiveByGroup = function (groupId: string) {
  return this.find({
    groupId,
    status: { $in: [GroupPlanningStatus.PLANNING, GroupPlanningStatus.VOTING] },
  }).sort({ createdAt: -1 });
};

export interface IGroupPlanningStatics {
  findActiveByGroup(groupId: string): Promise<IGroupPlanning[]>;
}

export type GroupPlanningModel = Model<IGroupPlanning, {}, {}> &
  IGroupPlanningStatics;

export default (mongoose.models.GroupPlanning as GroupPlanningModel) ||
  (mongoose.model<IGroupPlanning, GroupPlanningModel>(
    "GroupPlanning",
    GroupPlanningSchema,
  ) as GroupPlanningModel);
