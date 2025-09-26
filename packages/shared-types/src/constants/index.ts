export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    LOGOUT: "/auth/logout",
    REFRESH: "/auth/refresh",
    VERIFY: "/auth/verify",
  },
  USERS: {
    PROFILE: "/users/profile",
    PREFERENCES: "/users/preferences",
    FAVORITES: "/users/favorites",
    CONNECTIONS: "/users/connections",
  },
  ESTABLISHMENTS: {
    LIST: "/establishments",
    DETAIL: "/establishments/:id",
    SEARCH: "/establishments/search",
    NEARBY: "/establishments/nearby",
  },
  RESERVATIONS: {
    CREATE: "/reservations",
    LIST: "/reservations",
    DETAIL: "/reservations/:id",
    CANCEL: "/reservations/:id/cancel",
  },
} as const;

export const VALIDATION_RULES = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD: {
    MIN_LENGTH: 8,
    PATTERN: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/,
  },
  PHONE: /^\+?[1-9]\d{1,14}$/,
} as const;

export const BUSINESS_CONSTANTS = {
  RESERVATION: {
    MAX_PARTY_SIZE: 20,
    MIN_ADVANCE_HOURS: 2,
    MAX_ADVANCE_DAYS: 60,
  },
  REVIEW: {
    MIN_RATING: 1,
    MAX_RATING: 5,
    MIN_CONTENT_LENGTH: 10,
    MAX_CONTENT_LENGTH: 1000,
  },
  GROUP: {
    MAX_MEMBERS: 50,
    MAX_VOTING_DURATION_DAYS: 7,
  },
} as const;
