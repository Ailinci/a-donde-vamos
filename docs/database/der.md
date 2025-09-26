BITEWARE - DIAGRAMA ENTIDAD RELACIÓN (DER)

=== ENTIDADES PRINCIPALES ===

USERS

- \_id (ObjectId, Primary Key)
- email (string, Unique Key)
- password (string)
- profile (object)
- preferences (object)
- favoriteEstablishments (array)
- pendingVisits (array)
- createdAt (date)
- status (string)

ESTABLISHMENTS

- \_id (ObjectId, Primary Key)
- businessInfo (object)
- location (object)
- categories (array)
- cuisineType (array)
- priceRange (number)
- operatingHours (object)
- features (array)
- ratings (object)
- status (string)

ESTABLISHMENT_ADMINS

- \_id (ObjectId, Primary Key)
- establishmentId (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id)
- email (string, Unique Key)
- password (string)
- profile (object)
- permissions (array)
- status (string)

MENUS

- \_id (ObjectId, Primary Key)
- establishmentId (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id)
- name (string)
- categories (array)
- isActive (boolean)
- validFrom (date)
- validUntil (date)

PROMOTIONS

- \_id (ObjectId, Primary Key)
- establishmentId (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id)
- title (string)
- type (string)
- discountPercentage (number)
- conditions (object)
- validFrom (date)
- validUntil (date)
- isActive (boolean)

RESERVATIONS

- \_id (ObjectId, Primary Key)
- userId (ObjectId, Foreign Key -> USERS.\_id)
- establishmentId (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id)
- groupPlanningId (ObjectId, Foreign Key -> GROUP_PLANNINGS.\_id, nullable)
- reservationDetails (object)
- contact (object)
- status (string)
- timeline (array)

REVIEWS

- \_id (ObjectId, Primary Key)
- userId (ObjectId, Foreign Key -> USERS.\_id)
- establishmentId (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id)
- reservationId (ObjectId, Foreign Key -> RESERVATIONS.\_id, nullable)
- ratings (object)
- content (object)
- visitInfo (object)
- isVerified (boolean)
- status (string)

GROUPS

- \_id (ObjectId, Primary Key)
- name (string)
- createdBy (ObjectId, Foreign Key -> USERS.\_id)
- members (array)
- settings (object)
- status (string)

GROUP_PLANNINGS

- \_id (ObjectId, Primary Key)
- groupId (ObjectId, Foreign Key -> GROUPS.\_id)
- createdBy (ObjectId, Foreign Key -> USERS.\_id)
- title (string)
- restaurantOptions (array)
- selectedEstablishment (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id, nullable)
- participants (array)
- status (string)

GROUP_VOTES

- \_id (ObjectId, Primary Key)
- groupPlanningId (ObjectId, Foreign Key -> GROUP_PLANNINGS.\_id)
- userId (ObjectId, Foreign Key -> USERS.\_id)
- establishmentId (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id)
- voteType (string)
- comment (string)
- votedAt (date)

NOTIFICATIONS

- \_id (ObjectId, Primary Key)
- recipientId (ObjectId, Foreign Key -> USERS.\_id or ESTABLISHMENT_ADMINS.\_id)
- recipientType (string)
- type (string)
- content (object)
- isRead (boolean)

ESTABLISHMENT_ANALYTICS

- \_id (ObjectId, Primary Key)
- establishmentId (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id)
- date (date)
- metrics (object)

MEDIA

- \_id (ObjectId, Primary Key)
- entityType (string)
- entityId (ObjectId, Foreign Key -> multiple entities based on entityType)
- imageUrl (string)
- caption (string)
- uploadedBy (ObjectId, Foreign Key -> USERS.\_id or ESTABLISHMENT_ADMINS.\_id)
- fileType (string)
- fileSize (number)
- uploadedAt (date)
- status (string)

AVAILABILITY_SLOTS

- \_id (ObjectId, Primary Key)
- establishmentId (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id)
- date (date)
- timeSlot (string)
- maxCapacity (number)
- currentReservations (number)
- availableSpots (number)
- isActive (boolean)

USER_INTERACTIONS

- \_id (ObjectId, Primary Key)
- userId (ObjectId, Foreign Key -> USERS.\_id)
- establishmentId (ObjectId, Foreign Key -> ESTABLISHMENTS.\_id)
- interactionType (string)
- metadata (object)
- timestamp (date)
- sessionId (string)

USER_CONNECTIONS

- \_id (ObjectId, Primary Key)
- userId (ObjectId, Foreign Key -> USERS.\_id)
- friendId (ObjectId, Foreign Key -> USERS.\_id)
- status (string)
- requestedAt (date)
- acceptedAt (date)
- requestedBy (ObjectId, Foreign Key -> USERS.\_id)

=== RELACIONES ===

USERS (1:N) USER_CONNECTIONS (userId)
USERS (1:N) USER_CONNECTIONS (friendId)
USERS (1:N) USER_CONNECTIONS (requestedBy)
USERS (1:N) USER_INTERACTIONS
USERS (1:N) RESERVATIONS
USERS (1:N) REVIEWS
USERS (1:N) GROUP_VOTES
USERS (1:N) NOTIFICATIONS (when recipientType = "user")
USERS (1:N) GROUPS (createdBy)
USERS (1:N) GROUP_PLANNINGS (createdBy)
USERS (1:N) MEDIA (uploadedBy when entityType relates to user)

ESTABLISHMENTS (1:N) ESTABLISHMENT_ADMINS
ESTABLISHMENTS (1:N) MENUS
ESTABLISHMENTS (1:N) PROMOTIONS
ESTABLISHMENTS (1:N) RESERVATIONS
ESTABLISHMENTS (1:N) REVIEWS
ESTABLISHMENTS (1:N) USER_INTERACTIONS
ESTABLISHMENTS (1:N) AVAILABILITY_SLOTS
ESTABLISHMENTS (1:N) ESTABLISHMENT_ANALYTICS
ESTABLISHMENTS (1:N) GROUP_VOTES
ESTABLISHMENTS (1:N) GROUP_PLANNINGS (selectedEstablishment)
ESTABLISHMENTS (1:N) MEDIA (when entityType = "establishment")

ESTABLISHMENT_ADMINS (1:N) NOTIFICATIONS (when recipientType = "admin")
ESTABLISHMENT_ADMINS (1:N) MEDIA (uploadedBy when entityType relates to establishment)

GROUPS (1:N) GROUP_PLANNINGS
GROUP_PLANNINGS (1:N) GROUP_VOTES
GROUP_PLANNINGS (1:N) RESERVATIONS (optional relation)

RESERVATIONS (1:N) REVIEWS (optional relation)

MEDIA (N:1) Multiple entities (polymorphic relation based on entityType and entityId)

- Can relate to: USERS, ESTABLISHMENTS, REVIEWS, MENUS

=== NOTAS ADICIONALES ===

- Todas las entidades usan ObjectId de MongoDB como Primary Key
- Las relaciones muchos a muchos se implementan mediante arrays embebidos (ej: groups.members, group_plannings.participants)
- MEDIA es una entidad polimórfica que puede relacionarse con diferentes entidades según entityType
- Los campos object y array contendrán subdocumentos complejos según las necesidades específicas
- El sistema soporta tanto usuarios individuales como administradores de establecimientos
- La planificación grupal permite votación colaborativa para seleccionar restaurantes
