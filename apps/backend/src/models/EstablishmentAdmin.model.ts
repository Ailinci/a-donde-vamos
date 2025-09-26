import mongoose, { Schema, Model } from "mongoose";
import bcrypt from "bcryptjs";
import { IEstablishmentAdmin, EntityStatus } from "@a_donde_vamos/shared-types";

const EstablishmentAdminSchema = new Schema<IEstablishmentAdmin>(
  {
    establishmentId: {
      type: Schema.Types.ObjectId,
      ref: "Establishment",
      required: true,
    },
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
      firstName: { type: String, required: true, trim: true },
      lastName: { type: String, required: true, trim: true },
      phoneNumber: { type: String, trim: true },
      position: { type: String, trim: true },
    },
    permissions: [
      {
        type: String,
        required: true,
      },
    ],
    status: {
      type: String,
      enum: Object.values(EntityStatus),
      required: true,
      default: EntityStatus.PENDING,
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

// Indexes
EstablishmentAdminSchema.index({ email: 1 }, { unique: true });
EstablishmentAdminSchema.index({ establishmentId: 1 });
EstablishmentAdminSchema.index({ status: 1 });

EstablishmentAdminSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error as Error);
  }
});

EstablishmentAdminSchema.methods.comparePassword = async function (
  candidatePassword: string,
): Promise<boolean> {
  try {
    return await bcrypt.compare(candidatePassword, this.password);
  } catch (error) {
    return false;
  }
};

EstablishmentAdminSchema.statics.findByEmail = function (email: string) {
  return this.findOne({ email: email.toLowerCase() });
};

EstablishmentAdminSchema.statics.findByEstablishment = function (
  establishmentId: string,
) {
  return this.find({
    establishmentId,
    status: EntityStatus.ACTIVE,
  });
};

export interface IEstablishmentAdminMethods {
  comparePassword(candidatePassword: string): Promise<boolean>;
}

export interface IEstablishmentAdminStatics {
  findByEmail(email: string): Promise<IEstablishmentAdmin | null>;
  findByEstablishment(establishmentId: string): Promise<IEstablishmentAdmin[]>;
}

export type EstablishmentAdminModel = Model<
  IEstablishmentAdmin,
  {},
  IEstablishmentAdminMethods
> &
  IEstablishmentAdminStatics;

export default (mongoose.models
  .EstablishmentAdmin as EstablishmentAdminModel) ||
  (mongoose.model<IEstablishmentAdmin, EstablishmentAdminModel>(
    "EstablishmentAdmin",
    EstablishmentAdminSchema,
  ) as EstablishmentAdminModel);
