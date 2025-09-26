export enum EntityStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  PENDING = "pending",
  DELETED = "deleted",
}

export enum UserStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  SUSPENDED = "suspended",
  PENDING_VERIFICATION = "pending_verification",
}

export enum ReservationStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
  NO_SHOW = "no_show",
}

export enum ReviewStatus {
  ACTIVE = "active",
  HIDDEN = "hidden",
  PENDING_MODERATION = "pending_moderation",
  REPORTED = "reported",
}

export enum GroupStatus {
  ACTIVE = "active",
  INACTIVE = "inactive",
  ARCHIVED = "archived",
}

export enum GroupPlanningStatus {
  PLANNING = "planning",
  VOTING = "voting",
  CONFIRMED = "confirmed",
  CANCELLED = "cancelled",
  COMPLETED = "completed",
}

export enum VoteType {
  UPVOTE = "upvote",
  DOWNVOTE = "downvote",
  NEUTRAL = "neutral",
}

export enum NotificationType {
  RESERVATION_CONFIRMED = "reservation_confirmed",
  RESERVATION_CANCELLED = "reservation_cancelled",
  GROUP_INVITATION = "group_invitation",
  GROUP_PLANNING_UPDATE = "group_planning_update",
  REVIEW_REMINDER = "review_reminder",
  PROMOTION_ALERT = "promotion_alert",
  SYSTEM_NOTIFICATION = "system_notification",
}

export enum RecipientType {
  USER = "user",
  ADMIN = "admin",
}

export enum MediaEntityType {
  USER = "user",
  ESTABLISHMENT = "establishment",
  REVIEW = "review",
  MENU = "menu",
  PROMOTION = "promotion",
}

export enum InteractionType {
  VIEW = "view",
  CLICK = "click",
  FAVORITE = "favorite",
  SHARE = "share",
  CALL = "call",
  DIRECTIONS = "directions",
  MENU_VIEW = "menu_view",
  PROMOTION_VIEW = "promotion_view",
}

export enum ConnectionStatus {
  PENDING = "pending",
  ACCEPTED = "accepted",
  DECLINED = "declined",
  BLOCKED = "blocked",
}

export enum PromotionType {
  PERCENTAGE_DISCOUNT = "percentage_discount",
  FIXED_AMOUNT = "fixed_amount",
  BUY_ONE_GET_ONE = "buy_one_get_one",
  SPECIAL_MENU = "special_menu",
}

export enum CuisineType {
  ITALIAN = "italian",
  MEXICAN = "mexican",
  CHINESE = "chinese",
  JAPANESE = "japanese",
  INDIAN = "indian",
  AMERICAN = "american",
  ARGENTINIAN = "argentinian",
  MEDITERRANEAN = "mediterranean",
  THAI = "thai",
  FRENCH = "french",
  ASIAN = "asian",
  OTHER = "other",
  HEALTHY = "healthy",
  VEGAN = "vegan",
  VEGETARIAN = "vegetarian",
}

export enum PriceRange {
  BUDGET = 1,
  MODERATE = 2,
  EXPENSIVE = 3,
  VERY_EXPENSIVE = 4,
}

export enum DayOfWeek {
  MONDAY = "monday",
  TUESDAY = "tuesday",
  WEDNESDAY = "wednesday",
  THURSDAY = "thursday",
  FRIDAY = "friday",
  SATURDAY = "saturday",
  SUNDAY = "sunday",
}
