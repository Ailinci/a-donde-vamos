import mongoose, { Schema, Model } from "mongoose";
import {
  IReservation,
  ReservationDetails,
  ReservationContact,
  ReservationTimeline,
  ReservationStatus,
} from "@a_donde_vamos/shared-types";

const ReservationDetailsSchema = new Schema<ReservationDetails>(
  {
    date: { type: Date, required: true },
    time: { type: String, required: true },
    numberOfPeople: { type: Number, required: true, min: 1 },
    tablePreferences: { type: String, trim: true },
    specialRequests: { type: String, trim: true },
    occasionType: { type: String, trim: true },
    estimatedDuration: { type: Number, min: 0 },
  },
  { _id: false },
);

const ReservationContactSchema = new Schema<ReservationContact>(
  {
    name: { type: String, required: true, trim: true },
    phoneNumber: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
    },
    alternativeContact: { type: String, trim: true },
  },
  { _id: false },
);

const ReservationTimelineSchema = new Schema<ReservationTimeline>(
  {
    status: {
      type: String,
      enum: Object.values(ReservationStatus),
      required: true,
    },
    timestamp: { type: Date, required: true, default: Date.now },
    notes: { type: String, trim: true },
    updatedBy: { type: Schema.Types.ObjectId },
  },
  { _id: true },
);

const ReservationSchema = new Schema<IReservation>(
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
    },
    groupPlanningId: {
      type: Schema.Types.ObjectId,
      ref: "GroupPlanning",
    },
    reservationDetails: {
      type: ReservationDetailsSchema,
      required: true,
    },
    contact: {
      type: ReservationContactSchema,
      required: true,
    },
    status: {
      type: String,
      enum: Object.values(ReservationStatus),
      required: true,
      default: ReservationStatus.PENDING,
    },
    timeline: [ReservationTimelineSchema],
    confirmationCode: {
      type: String,
    },
    cancellationReason: {
      type: String,
      trim: true,
    },
    noShowReason: {
      type: String,
      trim: true,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
ReservationSchema.index({ userId: 1, status: 1 });
ReservationSchema.index({ establishmentId: 1, status: 1 });
ReservationSchema.index({ "reservationDetails.date": 1 });
ReservationSchema.index(
  { confirmationCode: 1 },
  { unique: true, sparse: true },
);

ReservationSchema.statics.findUpcomingByUser = function (userId: string) {
  return this.find({
    userId,
    "reservationDetails.date": { $gte: new Date() },
    status: { $in: [ReservationStatus.PENDING, ReservationStatus.CONFIRMED] },
  }).sort({ "reservationDetails.date": 1 });
};

export interface IReservationStatics {
  findUpcomingByUser(userId: string): Promise<IReservation[]>;
}

export type ReservationModel = Model<IReservation, {}, {}> &
  IReservationStatics;

export default (mongoose.models.Reservation as ReservationModel) ||
  (mongoose.model<IReservation, ReservationModel>(
    "Reservation",
    ReservationSchema,
  ) as ReservationModel);
