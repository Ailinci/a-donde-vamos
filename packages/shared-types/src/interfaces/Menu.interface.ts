import { BaseEntityWithTimestamp, MongoId } from "./common";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  ingredients?: string[];
  allergens?: string[];
  isVegetarian: boolean;
  isVegan: boolean;
  isGlutenFree: boolean;
  isSpicy: boolean;
  spicyLevel?: 1 | 2 | 3 | 4 | 5;
  calories?: number;
  preparationTime?: number;
  imageUrl?: string;
  isAvailable: boolean;
  isSignatureDish: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  description?: string;
  displayOrder: number;
  items: MenuItem[];
}

export interface IMenu extends BaseEntityWithTimestamp {
  establishmentId: MongoId;
  name: string;
  description?: string;
  categories: MenuCategory[];
  isActive: boolean;
  validFrom?: Date;
  validUntil?: Date;
}
