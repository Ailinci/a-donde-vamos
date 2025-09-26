import mongoose, { Schema, Model } from "mongoose";
import {
  IPromotion,
  PromotionConditions,
  PromotionType,
} from "@a_donde_vamos/shared-types";

const PromotionConditionsSchema = new Schema<PromotionConditions>(
  {
    minimumPeople: { type: Number, min: 1 },
    maximumPeople: { type: Number, min: 1 },
    validDays: [{ type: String }],
    validHours: {
      start: { type: String, required: true },
      end: { type: String, required: true },
    },
    minimumAmount: { type: Number, min: 0 },
    applicableMenuItems: [{ type: String }],
    maxUsesPerCustomer: { type: Number, min: 1 },
    totalMaxUses: { type: Number, min: 1 },
    requiresReservation: { type: Boolean },
  },
  { _id: false },
);

const PromotionSchema = new Schema<IPromotion>(
  {
    establishmentId: {
      type: Schema.Types.ObjectId,
      ref: "Establishment",
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    type: {
      type: String,
      enum: Object.values(PromotionType),
      required: true,
    },
    discountPercentage: {
      type: Number,
      min: 0,
      max: 100,
    },
    discountAmount: {
      type: Number,
      min: 0,
    },
    conditions: {
      type: PromotionConditionsSchema,
      required: true,
    },
    validFrom: {
      type: Date,
      required: true,
    },
    validUntil: {
      type: Date,
      required: true,
    },
    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
    imageUrl: {
      type: String,
    },
    termsAndConditions: {
      type: String,
      trim: true,
    },
    currentUses: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
PromotionSchema.index({ establishmentId: 1 });
PromotionSchema.index({ isActive: 1 });
PromotionSchema.index({ validFrom: 1, validUntil: 1 });
PromotionSchema.index({ type: 1 });

PromotionSchema.statics.findActiveByEstablishment = function (
  establishmentId: string,
) {
  const now = new Date();
  return this.find({
    establishmentId,
    isActive: true,
    validFrom: { $lte: now },
    validUntil: { $gte: now },
  }).sort({ createdAt: -1 });
};

export interface IPromotionStatics {
  findActiveByEstablishment(establishmentId: string): Promise<IPromotion[]>;
}

export type PromotionModel = Model<IPromotion, {}, {}> & IPromotionStatics;

export default (mongoose.models.Promotion as PromotionModel) ||
  (mongoose.model<IPromotion, PromotionModel>(
    "Promotion",
    PromotionSchema,
  ) as PromotionModel);
