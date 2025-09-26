import { BaseEntityWithTimestamp, MongoId } from "./common";
import { GroupStatus, GroupPlanningStatus, VoteType } from "../enums";

export interface GroupMember {
  userId: MongoId;
  role: "admin" | "member";
  joinedAt: Date;
  isActive: boolean;
}

export interface GroupSettings {
  isPrivate: boolean;
  allowMemberInvites: boolean;
  requireApprovalForPlannings: boolean;
  defaultVotingDuration: number;
  maxMembers: number;
}

export interface IGroup extends BaseEntityWithTimestamp {
  name: string;
  description?: string;
  createdBy: MongoId;
  members: GroupMember[];
  settings: GroupSettings;
  status: GroupStatus;
  avatar?: string;
}

export interface RestaurantOption {
  establishmentId: MongoId;
  proposedBy: MongoId;
  proposedAt: Date;
  reason?: string;
  votes: {
    upvotes: number;
    downvotes: number;
    neutrals: number;
  };
}

export interface PlanningParticipant {
  userId: MongoId;
  status: "invited" | "confirmed" | "declined" | "maybe";
  respondedAt?: Date;
  canVote: boolean;
}

export interface IGroupPlanning extends BaseEntityWithTimestamp {
  groupId: MongoId;
  createdBy: MongoId;
  title: string;
  description?: string;
  proposedDate?: Date;
  proposedTime?: string;
  restaurantOptions: RestaurantOption[];
  selectedEstablishment?: MongoId;
  participants: PlanningParticipant[];
  votingDeadline?: Date;
  status: GroupPlanningStatus;
  finalDecision?: {
    decidedAt: Date;
    decidedBy: MongoId;
    reason?: string;
  };
}

export interface IGroupVote extends BaseEntityWithTimestamp {
  groupPlanningId: MongoId;
  userId: MongoId;
  establishmentId: MongoId;
  voteType: VoteType;
  comment?: string;
  votedAt: Date;
}
