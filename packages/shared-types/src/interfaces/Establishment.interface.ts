import { BaseEntityWithTimestamp, MongoId } from "./common";
import { EntityStatus, CuisineType, PriceRange, DayOfWeek } from "../enums";

export interface BusinessInfo {
  name: string;
  description: string;
  website?: string;
  taxId?: string;
  legalName?: string;
}

export interface ContactInfo {
  phoneNumber: string;
  email: string;
  whatsapp?: string;
}

export interface Location {
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  googlePlaceId?: string;
}

export type OperatingHours = {
  [key in DayOfWeek]: {
    isOpen: boolean;
    openTime?: string;
    closeTime?: string;
    breakStart?: string;
    breakEnd?: string;
  };
};

export interface EstablishmentFeatures {
  hasParking: boolean;
  hasWifi: boolean;
  hasOutdoorSeating: boolean;
  acceptsReservations: boolean;
  hasDelivery: boolean;
  hasTakeout: boolean;
  isAccessible: boolean;
  acceptsCards: boolean;
  acceptsCash: boolean;
  hasLiveMusic: boolean;
  isPetFriendly: boolean;
}

export interface EstablishmentRatings {
  overall: number;
  food: number;
  service: number;
  ambiance: number;
  value: number;
  totalReviews: number;
}

export interface IEstablishment extends BaseEntityWithTimestamp {
  businessInfo: BusinessInfo;
  contactInfo: ContactInfo;
  location: Location;
  categories: string[];
  cuisineType: CuisineType[];
  priceRange: PriceRange;
  operatingHours: OperatingHours;
  features: EstablishmentFeatures;
  ratings: EstablishmentRatings;
  status: EntityStatus;
}

export interface IEstablishmentAdmin extends BaseEntityWithTimestamp {
  establishmentId: MongoId;
  email: string;
  password: string;
  profile: {
    firstName: string;
    lastName: string;
    phoneNumber?: string;
    position?: string;
  };
  permissions: string[];
  status: EntityStatus;
}
