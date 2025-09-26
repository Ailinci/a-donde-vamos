import { BaseEntityWithTimestamp, MongoId } from "./common";
import { ReviewStatus } from "../enums";

export interface ReviewRatings {
  overall: number;
  food: number;
  service: number;
  ambiance: number;
  value: number;
}

export interface ReviewContent {
  title?: string;
  text: string;
  pros?: string[];
  cons?: string[];
  recommendedDishes?: string[];
  photos?: string[];
}

export interface VisitInfo {
  visitDate: Date;
  partySize: number;
  mealType: "breakfast" | "lunch" | "dinner" | "brunch" | "drinks" | "other";
  orderTotal?: number;
  waitTime?: number;
}

export interface IReview extends BaseEntityWithTimestamp {
  userId: MongoId;
  establishmentId: MongoId;
  reservationId?: MongoId;
  ratings: ReviewRatings;
  content: ReviewContent;
  visitInfo: VisitInfo;
  isVerified: boolean;
  status: ReviewStatus;
  helpfulVotes: number;
  reportCount: number;
  establishmentResponse?: {
    text: string;
    respondedAt: Date;
    respondedBy: MongoId;
  };
}
