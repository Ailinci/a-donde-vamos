import { BaseEntityWithTimestamp, MongoId } from "./common";
import { UserStatus, CuisineType } from "../enums";

export interface UserProfile {
  firstName: string;
  lastName: string;
  dateOfBirth?: Date;
  phoneNumber?: string;
  avatar?: string;
  bio?: string;
}

export interface UserPreferences {
  cuisineTypes: CuisineType[];
  priceRange: number[];
  dietaryRestrictions: string[];
  locationRadius: number;
  notificationSettings: {
    email: boolean;
    push: boolean;
    sms: boolean;
  };
}

export interface IUser extends BaseEntityWithTimestamp {
  email: string;
  password: string;
  profile: UserProfile;
  preferences: UserPreferences;
  favoriteEstablishments: MongoId[];
  pendingVisits: MongoId[];
  status: UserStatus;
}

export interface IUserConnection extends BaseEntityWithTimestamp {
  userId: MongoId;
  friendId: MongoId;
  status: string;
  requestedAt: Date;
  acceptedAt?: Date;
  requestedBy: MongoId;
}
