import { BaseEntityWithTimestamp, MongoId } from "./common";
import { PromotionType } from "../enums";

export interface PromotionConditions {
  minimumPeople?: number;
  maximumPeople?: number;
  validDays?: string[];
  validHours?: {
    start: string;
    end: string;
  };
  minimumAmount?: number;
  applicableMenuItems?: string[];
  maxUsesPerCustomer?: number;
  totalMaxUses?: number;
  requiresReservation?: boolean;
}

export interface IPromotion extends BaseEntityWithTimestamp {
  establishmentId: MongoId;
  title: string;
  description: string;
  type: PromotionType;
  discountPercentage?: number;
  discountAmount?: number;
  conditions: PromotionConditions;
  validFrom: Date;
  validUntil: Date;
  isActive: boolean;
  imageUrl?: string;
  termsAndConditions?: string;
  currentUses: number;
}
