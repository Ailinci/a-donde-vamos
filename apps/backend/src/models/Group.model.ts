import mongoose, { Schema, Model } from "mongoose";
import {
  IGroup,
  GroupMember,
  GroupSettings,
  GroupStatus,
} from "@a_donde_vamos/shared-types";

const GroupMemberSchema = new Schema<GroupMember>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    role: {
      type: String,
      enum: ["admin", "member"],
      required: true,
    },
    joinedAt: {
      type: Date,
      required: true,
      default: Date.now,
    },
    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  { _id: false },
);

const GroupSettingsSchema = new Schema<GroupSettings>(
  {
    isPrivate: { type: Boolean, required: true, default: false },
    allowMemberInvites: { type: Boolean, required: true, default: true },
    requireApprovalForPlannings: {
      type: Boolean,
      required: true,
      default: true,
    },
    defaultVotingDuration: { type: Number, required: true, default: 24 },
    maxMembers: { type: Number, required: true, default: 20 },
  },
  { _id: false },
);

const GroupSchema = new Schema<IGroup>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    members: {
      type: [GroupMemberSchema],
      required: true,
      default: [],
    },
    settings: {
      type: GroupSettingsSchema,
      required: true,
      default: () => ({}),
    },
    status: {
      type: String,
      enum: Object.values(GroupStatus),
      required: true,
      default: GroupStatus.ACTIVE,
    },
    avatar: {
      type: String,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
GroupSchema.index({ createdBy: 1 });
GroupSchema.index({ "members.userId": 1 });
GroupSchema.index({ status: 1 });

GroupSchema.pre("save", function (next) {
  if (this.isNew) {
    const creatorExists = this.members.some(
      (member) => member.userId.toString() === this.createdBy.toString(),
    );

    if (!creatorExists) {
      this.members.push({
        userId: this.createdBy,
        role: "admin",
        joinedAt: new Date(),
        isActive: true,
      } as GroupMember);
    }
  }
  next();
});

GroupSchema.methods.getActiveMembers = function () {
  return this.members.filter((member: GroupMember) => member.isActive);
};

GroupSchema.methods.isMember = function (userId: string) {
  return this.members.some(
    (member: GroupMember) =>
      member.userId.toString() === userId && member.isActive,
  );
};

GroupSchema.methods.isAdmin = function (userId: string) {
  return this.members.some(
    (member: GroupMember) =>
      member.userId.toString() === userId &&
      member.isActive &&
      member.role === "admin",
  );
};

GroupSchema.statics.findByUser = function (userId: string) {
  return this.find({
    "members.userId": userId,
    "members.isActive": true,
    status: GroupStatus.ACTIVE,
  });
};

export interface IGroupMethods {
  getActiveMembers(): GroupMember[];
  isMember(userId: string): boolean;
  isAdmin(userId: string): boolean;
}

export interface IGroupStatics {
  findByUser(userId: string): Promise<IGroup[]>;
}

export type GroupModel = Model<IGroup, {}, IGroupMethods> & IGroupStatics;

export default (mongoose.models.Group as GroupModel) ||
  (mongoose.model<IGroup, GroupModel>("Group", GroupSchema) as GroupModel);
