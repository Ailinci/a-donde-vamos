import mongoose, { Schema, Model } from "mongoose";
import {
  IEstablishment,
  BusinessInfo,
  ContactInfo,
  Location,
  OperatingHours,
  EstablishmentFeatures,
  EstablishmentRatings,
  EntityStatus,
  CuisineType,
  PriceRange,
  DayOfWeek,
} from "@a_donde_vamos/shared-types";

const BusinessInfoSchema = new Schema<BusinessInfo>(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    website: { type: String, trim: true },
    taxId: { type: String, trim: true },
    legalName: { type: String, trim: true },
  },
  { _id: false },
);

const ContactInfoSchema = new Schema<ContactInfo>(
  {
    phoneNumber: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      validate: {
        validator: (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
        message: "Invalid email format",
      },
    },
    whatsapp: { type: String, trim: true },
  },
  { _id: false },
);

const LocationSchema = new Schema<Location>(
  {
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true },
    state: { type: String, required: true, trim: true },
    zipCode: { type: String, required: true, trim: true },
    country: { type: String, required: true, trim: true },
    coordinates: {
      latitude: { type: Number, required: true, min: -90, max: 90 },
      longitude: { type: Number, required: true, min: -180, max: 180 },
    },
    googlePlaceId: { type: String, trim: true },
  },
  { _id: false },
);

const OperatingHoursSchema = new Schema<OperatingHours>(
  {
    [DayOfWeek.MONDAY]: {
      isOpen: { type: Boolean, required: true },
      openTime: { type: String },
      closeTime: { type: String },
      breakStart: { type: String },
      breakEnd: { type: String },
    },
    [DayOfWeek.TUESDAY]: {
      isOpen: { type: Boolean, required: true },
      openTime: { type: String },
      closeTime: { type: String },
      breakStart: { type: String },
      breakEnd: { type: String },
    },
    [DayOfWeek.WEDNESDAY]: {
      isOpen: { type: Boolean, required: true },
      openTime: { type: String },
      closeTime: { type: String },
      breakStart: { type: String },
      breakEnd: { type: String },
    },
    [DayOfWeek.THURSDAY]: {
      isOpen: { type: Boolean, required: true },
      openTime: { type: String },
      closeTime: { type: String },
      breakStart: { type: String },
      breakEnd: { type: String },
    },
    [DayOfWeek.FRIDAY]: {
      isOpen: { type: Boolean, required: true },
      openTime: { type: String },
      closeTime: { type: String },
      breakStart: { type: String },
      breakEnd: { type: String },
    },
    [DayOfWeek.SATURDAY]: {
      isOpen: { type: Boolean, required: true },
      openTime: { type: String },
      closeTime: { type: String },
      breakStart: { type: String },
      breakEnd: { type: String },
    },
    [DayOfWeek.SUNDAY]: {
      isOpen: { type: Boolean, required: true },
      openTime: { type: String },
      closeTime: { type: String },
      breakStart: { type: String },
      breakEnd: { type: String },
    },
  },
  { _id: false },
);

const EstablishmentFeaturesSchema = new Schema<EstablishmentFeatures>(
  {
    hasParking: { type: Boolean, required: true },
    hasWifi: { type: Boolean, required: true },
    hasOutdoorSeating: { type: Boolean, required: true },
    acceptsReservations: { type: Boolean, required: true },
    hasDelivery: { type: Boolean, required: true },
    hasTakeout: { type: Boolean, required: true },
    isAccessible: { type: Boolean, required: true },
    acceptsCards: { type: Boolean, required: true },
    acceptsCash: { type: Boolean, required: true },
    hasLiveMusic: { type: Boolean, required: true },
    isPetFriendly: { type: Boolean, required: true },
  },
  { _id: false },
);

const EstablishmentRatingsSchema = new Schema<EstablishmentRatings>(
  {
    overall: { type: Number, required: true },
    food: { type: Number, required: true },
    service: { type: Number, required: true },
    ambiance: { type: Number, required: true },
    value: { type: Number, required: true },
    totalReviews: { type: Number, required: true },
  },
  { _id: false },
);

const EstablishmentSchema = new Schema<IEstablishment>(
  {
    businessInfo: {
      type: BusinessInfoSchema,
      required: true,
    },
    contactInfo: {
      type: ContactInfoSchema,
      required: true,
    },
    location: {
      type: LocationSchema,
      required: true,
    },
    categories: [
      {
        type: String,
        trim: true,
      },
    ],
    cuisineType: [
      {
        type: String,
        enum: Object.values(CuisineType),
      },
    ],
    priceRange: {
      type: Number,
      enum: Object.values(PriceRange).filter(
        (value) => typeof value === "number",
      ),
    },
    operatingHours: {
      type: OperatingHoursSchema,
      default: () => ({}),
    },
    features: {
      type: EstablishmentFeaturesSchema,
      default: () => ({}),
    },
    ratings: {
      type: EstablishmentRatingsSchema,
      default: () => ({}),
    },
    status: {
      type: String,
      enum: Object.values(EntityStatus),
      default: EntityStatus.PENDING,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
EstablishmentSchema.index({
  "businessInfo.name": "text",
  "businessInfo.description": "text",
});
EstablishmentSchema.index({ "location.coordinates": "2dsphere" });
EstablishmentSchema.index({ status: 1 });
EstablishmentSchema.index({ cuisineType: 1 });
EstablishmentSchema.index({ priceRange: 1 });
EstablishmentSchema.index({ "ratings.overall": -1 });
EstablishmentSchema.index({ "location.city": 1, "location.state": 1 });

EstablishmentSchema.statics.findNearby = function (
  latitude: number,
  longitude: number,
  maxDistance: number = 10000,
) {
  return this.find({
    "location.coordinates": {
      $near: {
        $geometry: {
          type: "Point",
          coordinates: [longitude, latitude],
        },
        $maxDistance: maxDistance,
      },
    },
    status: EntityStatus.ACTIVE,
  });
};

EstablishmentSchema.statics.findByCuisine = function (
  cuisineType: CuisineType,
) {
  return this.find({
    cuisineType: cuisineType,
    status: EntityStatus.ACTIVE,
  });
};

EstablishmentSchema.statics.findByPriceRange = function (
  minPrice: PriceRange,
  maxPrice: PriceRange,
) {
  return this.find({
    priceRange: { $gte: minPrice, $lte: maxPrice },
    status: EntityStatus.ACTIVE,
  });
};

EstablishmentSchema.methods.isOpenAt = function (date: Date): boolean {
  const dayNames = [
    "sunday",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
  ];
  const dayName = dayNames[date.getDay()] as DayOfWeek;
  const daySchedule = this.operatingHours[dayName];

  if (!daySchedule || !daySchedule.isOpen) {
    return false;
  }

  return true;
};

EstablishmentSchema.methods.updateRatings = function (newRating: {
  overall: number;
  food: number;
  service: number;
  ambiance: number;
  value: number;
}) {
  const currentRatings = this.ratings;
  const totalReviews = currentRatings.totalReviews;

  this.ratings.overall =
    (currentRatings.overall * totalReviews + newRating.overall) /
    (totalReviews + 1);
  this.ratings.food =
    (currentRatings.food * totalReviews + newRating.food) / (totalReviews + 1);
  this.ratings.service =
    (currentRatings.service * totalReviews + newRating.service) /
    (totalReviews + 1);
  this.ratings.ambiance =
    (currentRatings.ambiance * totalReviews + newRating.ambiance) /
    (totalReviews + 1);
  this.ratings.value =
    (currentRatings.value * totalReviews + newRating.value) /
    (totalReviews + 1);
  this.ratings.totalReviews = totalReviews + 1;

  return this.save();
};

export interface IEstablishmentMethods {
  isOpenAt(date: Date): boolean;
  updateRatings(newRating: {
    overall: number;
    food: number;
    service: number;
    ambiance: number;
    value: number;
  }): Promise<IEstablishment>;
}

export interface IEstablishmentStatics {
  findNearby(
    latitude: number,
    longitude: number,
    maxDistance?: number,
  ): Promise<IEstablishment[]>;
  findByCuisine(cuisineType: CuisineType): Promise<IEstablishment[]>;
  findByPriceRange(
    minPrice: PriceRange,
    maxPrice: PriceRange,
  ): Promise<IEstablishment[]>;
}

export type EstablishmentModel = Model<
  IEstablishment,
  {},
  IEstablishmentMethods
> &
  IEstablishmentStatics;

export default (mongoose.models.Establishment as EstablishmentModel) ||
  (mongoose.model<IEstablishment, EstablishmentModel>(
    "Establishment",
    EstablishmentSchema,
  ) as EstablishmentModel);
