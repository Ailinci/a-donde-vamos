import { ObjectId } from "mongodb";

export type MongoId = ObjectId;

export interface TimestampFields {
  createdAt: Date;
  updatedAt?: Date;
}

export interface BaseEntity {
  _id: MongoId;
}

export interface BaseEntityWithTimestamp extends BaseEntity, TimestampFields {}
