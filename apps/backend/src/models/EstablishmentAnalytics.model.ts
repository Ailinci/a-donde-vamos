import mongoose, { Schema, Model } from "mongoose";
import {
  IEstablishmentAnalytics,
  EstablishmentMetrics,
  ReservationMetrics,
  ReviewMetrics,
  VisitMetrics,
  RevenueMetrics,
} from "@a_donde_vamos/shared-types";

const ReservationMetricsSchema = new Schema<ReservationMetrics>(
  {
    totalReservations: { type: Number, required: true },
    confirmedReservations: { type: Number, required: true },
    cancelledReservations: { type: Number, required: true },
    noShowReservations: { type: Number, required: true },
    averagePartySize: { type: Number, required: true },
    peakHours: [{ type: String, required: true }],
    occupancyRate: { type: Number, required: true },
  },
  { _id: false },
);

const ReviewMetricsSchema = new Schema<ReviewMetrics>(
  {
    totalReviews: { type: Number, required: true },
    averageRating: { type: Number, required: true },
    ratingDistribution: {
      1: { type: Number },
      2: { type: Number },
      3: { type: Number },
      4: { type: Number },
      5: { type: Number },
    },
    verifiedReviewsPercentage: { type: Number },
  },
  { _id: false },
);

const VisitMetricsSchema = new Schema<VisitMetrics>(
  {
    profileViews: { type: Number },
    menuViews: { type: Number },
    photoViews: { type: Number },
    directionsClicks: { type: Number },
    phoneClicks: { type: Number },
    websiteClicks: { type: Number },
    uniqueVisitors: { type: Number },
  },
  { _id: false },
);

const RevenueMetricsSchema = new Schema<RevenueMetrics>(
  {
    estimatedRevenue: { type: Number },
    averageOrderValue: { type: Number },
    revenueFromReservations: { type: Number },
    promotionRedemptions: { type: Number },
  },
  { _id: false },
);

const EstablishmentMetricsSchema = new Schema<EstablishmentMetrics>(
  {
    reservations: { type: ReservationMetricsSchema },
    reviews: { type: ReviewMetricsSchema },
    visits: { type: VisitMetricsSchema },
    revenue: { type: RevenueMetricsSchema },
    favoriteCount: { type: Number },
    pendingVisitCount: { type: Number },
  },
  { _id: false },
);

const EstablishmentAnalyticsSchema = new Schema<IEstablishmentAnalytics>(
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
    metrics: {
      type: EstablishmentMetricsSchema,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
EstablishmentAnalyticsSchema.index(
  { establishmentId: 1, date: 1 },
  { unique: true },
);

EstablishmentAnalyticsSchema.statics.findByEstablishmentAndDateRange =
  function (establishmentId: string, startDate: Date, endDate: Date) {
    return this.find({
      establishmentId,
      date: { $gte: startDate, $lte: endDate },
    }).sort({ date: 1 });
  };

export interface IEstablishmentAnalyticsStatics {
  findByEstablishmentAndDateRange(
    establishmentId: string,
    startDate: Date,
    endDate: Date,
  ): Promise<IEstablishmentAnalytics[]>;
}

export type EstablishmentAnalyticsModel = Model<
  IEstablishmentAnalytics,
  {},
  {}
> &
  IEstablishmentAnalyticsStatics;

export default (mongoose.models
  .EstablishmentAnalytics as EstablishmentAnalyticsModel) ||
  (mongoose.model<IEstablishmentAnalytics, EstablishmentAnalyticsModel>(
    "EstablishmentAnalytics",
    EstablishmentAnalyticsSchema,
  ) as EstablishmentAnalyticsModel);
