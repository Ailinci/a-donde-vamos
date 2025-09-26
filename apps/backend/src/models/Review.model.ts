import mongoose, { Schema, Model } from "mongoose";
import {
  IReview,
  ReviewRatings,
  ReviewContent,
  VisitInfo,
  ReviewStatus,
} from "@a_donde_vamos/shared-types";

const ReviewRatingsSchema = new Schema<ReviewRatings>(
  {
    overall: { type: Number, required: true, min: 1, max: 5 },
    food: { type: Number, required: true, min: 1, max: 5 },
    service: { type: Number, required: true, min: 1, max: 5 },
    ambiance: { type: Number, required: true, min: 1, max: 5 },
    value: { type: Number, required: true, min: 1, max: 5 },
  },
  { _id: false },
);

const ReviewContentSchema = new Schema<ReviewContent>(
  {
    title: { type: String, trim: true },
    text: { type: String, required: true, trim: true },
    pros: [{ type: String, trim: true }],
    cons: [{ type: String, trim: true }],
    recommendedDishes: [{ type: String, trim: true }],
    photos: [{ type: String }],
  },
  { _id: false },
);

const VisitInfoSchema = new Schema<VisitInfo>(
  {
    visitDate: { type: Date, required: true },
    partySize: { type: Number, required: true, min: 1 },
    mealType: {
      type: String,
      enum: ["breakfast", "lunch", "dinner", "brunch", "drinks", "other"],
      required: true,
    },
    orderTotal: { type: Number, min: 0 },
    waitTime: { type: Number, min: 0 },
  },
  { _id: false },
);

const ReviewSchema = new Schema<IReview>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    establishmentId: {
      type: Schema.Types.ObjectId,
      ref: "Establishment",
      required: true,
      index: true,
    },
    reservationId: {
      type: Schema.Types.ObjectId,
      ref: "Reservation",
    },
    ratings: {
      type: ReviewRatingsSchema,
      required: true,
    },
    content: {
      type: ReviewContentSchema,
      required: true,
    },
    visitInfo: {
      type: VisitInfoSchema,
      required: true,
    },
    isVerified: {
      type: Boolean,
      required: true,
      default: false,
    },
    status: {
      type: String,
      enum: Object.values(ReviewStatus),
      required: true,
      default: ReviewStatus.ACTIVE,
    },
    helpfulVotes: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    reportCount: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    establishmentResponse: {
      text: { type: String, trim: true },
      respondedAt: { type: Date },
      respondedBy: {
        type: Schema.Types.ObjectId,
        ref: "EstablishmentAdmin",
      },
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
ReviewSchema.index({ establishmentId: 1, status: 1 });
ReviewSchema.index({ userId: 1 });
ReviewSchema.index({ "ratings.overall": -1 });
ReviewSchema.index({ isVerified: 1 });

ReviewSchema.statics.findPublishedByEstablishment = function (
  establishmentId: string,
) {
  return this.find({
    establishmentId,
    status: ReviewStatus.ACTIVE,
  })
    .populate("userId", "profile.firstName profile.lastName")
    .sort({ createdAt: -1 });
};

export interface IReviewStatics {
  findPublishedByEstablishment(establishmentId: string): Promise<IReview[]>;
}

export type ReviewModel = Model<IReview, {}, {}> & IReviewStatics;

export default (mongoose.models.Review as ReviewModel) ||
  (mongoose.model<IReview, ReviewModel>("Review", ReviewSchema) as ReviewModel);
