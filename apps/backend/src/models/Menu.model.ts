import mongoose, { Schema, Model } from "mongoose";
import { IMenu, MenuCategory, MenuItem } from "@a_donde_vamos/shared-types";

const MenuItemSchema = new Schema<MenuItem>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    category: { type: String, required: true, trim: true },
    ingredients: [{ type: String, trim: true }],
    allergens: [{ type: String, trim: true }],
    isVegetarian: { type: Boolean, required: true },
    isVegan: { type: Boolean, required: true },
    isGlutenFree: { type: Boolean, required: true },
    isSpicy: { type: Boolean, required: true },
    spicyLevel: { type: Number, enum: [1, 2, 3, 4, 5] },
    calories: { type: Number, min: 0 },
    preparationTime: { type: Number, min: 0 },
    imageUrl: { type: String },
    isAvailable: { type: Boolean, required: true },
    isSignatureDish: { type: Boolean, required: true },
  },
  { _id: false },
);

const MenuCategorySchema = new Schema<MenuCategory>(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    displayOrder: { type: Number, required: true },
    items: [MenuItemSchema],
  },
  { _id: false },
);

const MenuSchema = new Schema<IMenu>(
  {
    establishmentId: {
      type: Schema.Types.ObjectId,
      ref: "Establishment",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      trim: true,
    },
    categories: [MenuCategorySchema],
    isActive: {
      type: Boolean,
      required: true,
      default: true,
    },
    validFrom: {
      type: Date,
    },
    validUntil: {
      type: Date,
    },
  },
  {
    timestamps: true,
  },
);

// Indexes
MenuSchema.index({ establishmentId: 1 });
MenuSchema.index({ isActive: 1 });
MenuSchema.index({ validFrom: 1, validUntil: 1 });

MenuSchema.statics.findActiveByEstablishment = function (
  establishmentId: string,
) {
  const now = new Date();
  return this.find({
    establishmentId,
    isActive: true,
    $or: [
      { validFrom: { $lte: now }, validUntil: { $gte: now } },
      { validFrom: { $lte: now }, validUntil: null },
      { validFrom: null, validUntil: { $gte: now } },
      { validFrom: null, validUntil: null },
    ],
  }).sort({ createdAt: -1 });
};

export interface IMenuStatics {
  findActiveByEstablishment(establishmentId: string): Promise<IMenu[]>;
}

export type MenuModel = Model<IMenu, {}, {}> & IMenuStatics;

export default (mongoose.models.Menu as MenuModel) ||
  (mongoose.model<IMenu, MenuModel>("Menu", MenuSchema) as MenuModel);
