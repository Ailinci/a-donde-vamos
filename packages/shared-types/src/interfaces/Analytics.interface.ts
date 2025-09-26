import { BaseEntityWithTimestamp, MongoId } from "./common";
import { InteractionType } from "../enums";

export interface ReservationMetrics {
  totalReservations: number;
  confirmedReservations: number;
  cancelledReservations: number;
  noShowReservations: number;
  averagePartySize: number;
  peakHours: string[];
  occupancyRate: number;
}

export interface ReviewMetrics {
  totalReviews: number;
  averageRating: number;
  ratingDistribution: {
    1: number;
    2: number;
    3: number;
    4: number;
    5: number;
  };
  verifiedReviewsPercentage: number;
}

export interface VisitMetrics {
  profileViews: number;
  menuViews: number;
  photoViews: number;
  directionsClicks: number;
  phoneClicks: number;
  websiteClicks: number;
  uniqueVisitors: number;
}

export interface RevenueMetrics {
  estimatedRevenue: number;
  averageOrderValue: number;
  revenueFromReservations: number;
  promotionRedemptions: number;
}

export interface EstablishmentMetrics {
  reservations: ReservationMetrics;
  reviews: ReviewMetrics;
  visits: VisitMetrics;
  revenue: RevenueMetrics;
  favoriteCount: number;
  pendingVisitCount: number;
}

export interface IEstablishmentAnalytics extends BaseEntityWithTimestamp {
  establishmentId: MongoId;
  date: Date;
  metrics: EstablishmentMetrics;
}

export interface InteractionMetadata {
  source?: string;
  referrer?: string;
  userAgent?: string;
  deviceType?: "mobile" | "tablet" | "desktop";
  searchQuery?: string;
  filters?: Record<string, any>;
}

export interface IUserInteraction extends BaseEntityWithTimestamp {
  userId: MongoId;
  establishmentId: MongoId;
  interactionType: InteractionType;
  metadata: InteractionMetadata;
  timestamp: Date;
  sessionId: string;
}
