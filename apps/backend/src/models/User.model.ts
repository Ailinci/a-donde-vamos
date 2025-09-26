import mongoose, { Schema, Model } from "mongoose";
import bcrypt from "bcryptjs";
import {
  IUser,
  UserProfile,
  UserPreferences,
  UserStatus,
  CuisineType,
} from "@a_donde_vamos/shared-types";

const UserProfileSchema = new Schema<UserProfile>(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, required: true, trim: true },
    dateOfBirth: { type: Date },
    phoneNumber: { type: String, trim: true },
    avatar: { type: String },
    bio: { type: String },
  },
  { _id: false },
);

const UserPreferencesSchema = new Schema<UserPreferences>(
  {
    cuisineTypes: [
      {
        type: String,
        enum: Object.values(CuisineType),
        required: true,
      },
    ],
    priceRange: [{ type: Number, min: 1, max: 4 }],
    dietaryRestrictions: [{ type: String, trim: true }],
    locationRadius: { type: Number },
    notificationSettings: {
      email: { type: Boolean },
      push: { type: Boolean },
      sms: { type: Boolean },
    },
  },
  { _id: false },
);

const UserSchema = new Schema<IUser>(
  {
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
    password: {
      type: String,
      required: true,
      minlength: 8,
      select: false,
    },
    profile: {
      type: UserProfileSchema,
      required: true,
    },
    preferences: {
      type: UserPreferencesSchema,
      required: true,
    },
    favoriteEstablishments: [
      {
        type: Schema.Types.ObjectId,
        ref: "Establishment",
      },
    ],
    pendingVisits: [
      {
        type: Schema.Types.ObjectId,
        ref: "Establishment",
      },
    ],
    status: {
      type: String,
      enum: Object.values(UserStatus),
      default: UserStatus.PENDING_VERIFICATION,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform: (doc, ret) => {
        delete (ret as any).password;
        return ret;
      },
    },
  },
);

UserSchema.index({ email: 1 }, { unique: true });
UserSchema.index({ "profile.firstName": 1, "profile.lastName": 1 });
UserSchema.index({ status: 1 });
UserSchema.index({ favoriteEstablishments: 1 });

UserSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

UserSchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    return false;
  }
};

UserSchema.methods.getFullName = function (): string {
  return `${this.profile.firstName} ${this.profile.lastName}`;
};

UserSchema.statics.findByEmail = function (email: string) {
  return this.findOne({ email: email.toLowerCase() });
};

UserSchema.statics.findActive = function () {
  return this.find({ status: UserStatus.ACTIVE });
};

UserSchema.virtual("fullName").get(function () {
  return `${this.profile.firstName} ${this.profile.lastName}`;
});

export interface IUserMethods {
  comparePassword(candidatePassword: string): Promise<boolean>;
  getFullName(): string;
}

export interface IUserStatics {
  findByEmail(email: string): Promise<IUser | null>;
  findActive(): Promise<IUser[]>;
}

export type UserModel = Model<IUser, {}, IUserMethods> & IUserStatics;

export default (mongoose.models.User as UserModel) ||
  (mongoose.model<IUser, UserModel>("User", UserSchema) as UserModel);
