import { BaseEntityWithTimestamp, MongoId } from "./common";
import { ReservationStatus } from "../enums";

export interface ReservationDetails {
  date: Date;
  time: string;
  numberOfPeople: number;
  tablePreferences?: string;
  specialRequests?: string;
  occasionType?: string;
  estimatedDuration?: number;
}

export interface ReservationContact {
  name: string;
  phoneNumber: string;
  email: string;
  alternativeContact?: string;
}

export interface ReservationTimeline {
  status: ReservationStatus;
  timestamp: Date;
  notes?: string;
  updatedBy?: MongoId;
}

export interface IReservation extends BaseEntityWithTimestamp {
  userId: MongoId;
  establishmentId: MongoId;
  groupPlanningId?: MongoId;
  reservationDetails: ReservationDetails;
  contact: ReservationContact;
  status: ReservationStatus;
  timeline: ReservationTimeline[];
  confirmationCode?: string;
  cancellationReason?: string;
  noShowReason?: string;
}

export interface IAvailabilitySlot extends BaseEntityWithTimestamp {
  establishmentId: MongoId;
  date: Date;
  timeSlot: string;
  maxCapacity: number;
  currentReservations: number;
  availableSpots: number;
  isActive: boolean;
}
