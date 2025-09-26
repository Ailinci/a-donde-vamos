import mongoose, { Schema, Model } from "mongoose";
import { IAvailabilitySlot } from "@a_donde_vamos/shared-types";

const AvailabilitySlotSchema = new Schema<IAvailabilitySlot>(
  {
    establishmentId: {
      type: Schema.Types.ObjectId,
      ref: "Establishment",
      required: true,
      index: true,
    },
    date: {
      type: Date,
      required: true,
      index: true,
    },
    timeSlot: {
      type: String,
      required: true,
    },
    maxCapacity: {
      type: Number,
      required: true,
      min: 1,
    },
    currentReservations: {
      type: Number,
      required: true,
      default: 0,
      min: 0,
    },
    availableSpots: {
      type: Number,
      required: true,
      min: 0,
    },
    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
AvailabilitySlotSchema.index(
  { establishmentId: 1, date: 1, timeSlot: 1 },
  { unique: true },
);
AvailabilitySlotSchema.index({ isActive: 1 });

AvailabilitySlotSchema.statics.findAvailableByEstablishmentAndDate = function (
  establishmentId: string,
  date: Date,
) {
  return this.find({
    establishmentId,
    date,
    isActive: true,
    availableSpots: { $gt: 0 },
  }).sort({ timeSlot: 1 });
};

export interface IAvailabilitySlotStatics {
  findAvailableByEstablishmentAndDate(
    establishmentId: string,
    date: Date,
  ): Promise<IAvailabilitySlot[]>;
}

export type AvailabilitySlotModel = Model<IAvailabilitySlot, {}, {}> &
  IAvailabilitySlotStatics;

export default (mongoose.models.AvailabilitySlot as AvailabilitySlotModel) ||
  (mongoose.model<IAvailabilitySlot, AvailabilitySlotModel>(
    "AvailabilitySlot",
    AvailabilitySlotSchema,
  ) as AvailabilitySlotModel);
