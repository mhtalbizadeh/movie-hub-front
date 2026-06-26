# MovieHub - Database Schema (ERD)

This document describes the full database structure of MovieHub including tables, fields, and relationships.

---

# 1. USERS

Stores user account information.

## Fields
- id (UUID, PK)
- username (string, unique)
- email (string, unique)
- password_hash (string)
- bio (text)
- avatar_url (string)
- is_active (boolean)
- created_at (timestamp)
- updated_at (timestamp)

---

# 2. MOVIES

Stores movie and TV show information.

## Fields
- id (UUID, PK)
- imdb_id (string, unique)
- title (string)
- overview (text)
- poster_url (string)
- backdrop_url (string)
- release_date (date)
- runtime (int)
- average_rating (decimal)
- popularity (decimal)
- created_at (timestamp)
- updated_at (timestamp)

---

# 3. GENRES

Movie genres.

## Fields
- id (bigint, PK)
- name (string)
- slug (string)

---

# 4. MOVIE_GENRES

Many-to-many relation between movies and genres.

## Fields
- movie_id (UUID, FK → movies.id)
- genre_id (bigint, FK → genres.id)

---

# Relationship
MOVIES ⇄ GENRES (Many-to-Many)

---

# 5. PERSONS

Actors and directors.

## Fields
- id (UUID, PK)
- name (string)
- profile_image (string)
- biography (text)
- birth_date (date)

---

# 6. MOVIE_CASTS

Actors in movies.

## Fields
- movie_id (UUID, FK → movies.id)
- person_id (UUID, FK → persons.id)
- character_name (string)

---

# Relationship
MOVIES ⇄ PERSONS (Actors, Many-to-Many with role info)

---

# 7. MOVIE_DIRECTORS

Directors of movies.

## Fields
- movie_id (UUID, FK → movies.id)
- person_id (UUID, FK → persons.id)

---

# Relationship
MOVIES ⇄ PERSONS (Directors, Many-to-Many)

---

# 8. USER_MOVIES

Tracks user interaction with movies.

## Fields
- id (UUID, PK)
- user_id (UUID, FK → users.id)
- movie_id (UUID, FK → movies.id)
- status (string: WATCHED, WATCHING, PLAN_TO_WATCH, DROPPED)
- notes (text)
- created_at (timestamp)

---

# Relationship
USERS ⇄ MOVIES (Many-to-Many via USER_MOVIES)

---

# 9. RATINGS

User ratings for movies.

## Fields
- id (UUID, PK)
- user_id (UUID, FK → users.id)
- movie_id (UUID, FK → movies.id)
- rating (decimal 0.5 - 5)
- created_at (timestamp)
- updated_at (timestamp)

---

# Relationship
USERS ⇄ MOVIES (Many-to-Many via RATINGS)

---

# 10. REVIEWS

User reviews for movies.

## Fields
- id (UUID, PK)
- user_id (UUID, FK → users.id)
- movie_id (UUID, FK → movies.id)
- title (string)
- content (text)
- likes_count (int)
- comments_count (int)
- created_at (timestamp)
- updated_at (timestamp)

---

# Relationship
USERS → REVIEWS (One-to-Many)
MOVIES → REVIEWS (One-to-Many)

---

# 11. COMMENTS

Nested comments for reviews.

## Fields
- id (UUID, PK)
- review_id (UUID, FK → reviews.id)
- user_id (UUID, FK → users.id)
- parent_id (UUID, FK → comments.id, nullable)
- content (text)
- created_at (timestamp)
- updated_at (timestamp)

---

# Relationship
REVIEWS → COMMENTS (One-to-Many)
COMMENTS → COMMENTS (Recursive replies)

---

# 12. REVIEW_LIKES

Likes on reviews.

## Fields
- user_id (UUID, FK → users.id)
- review_id (UUID, FK → reviews.id)
- created_at (timestamp)

---

# Relationship
USERS ⇄ REVIEWS (Many-to-Many)

---

# 13. COMMENT_LIKES

Likes on comments.

## Fields
- user_id (UUID, FK → users.id)
- comment_id (UUID, FK → comments.id)
- created_at (timestamp)

---

# Relationship
USERS ⇄ COMMENTS (Many-to-Many)

---

# 14. FOLLOWS

User follow system.

## Fields
- follower_id (UUID, FK → users.id)
- following_id (UUID, FK → users.id)
- created_at (timestamp)

---

# Relationship
USERS ⇄ USERS (Self-referencing Many-to-Many)

---

# 15. LISTS

User-created movie lists.

## Fields
- id (UUID, PK)
- user_id (UUID, FK → users.id)
- name (string)
- description (text)
- cover_image (string)
- visibility (PUBLIC / PRIVATE)
- created_at (timestamp)
- updated_at (timestamp)

---

# Relationship
USERS → LISTS (One-to-Many)

---

# 16. LIST_MOVIES

Movies inside lists.

## Fields
- list_id (UUID, FK → lists.id)
- movie_id (UUID, FK → movies.id)
- position (int)
- added_at (timestamp)

---

# Relationship
LISTS ⇄ MOVIES (Many-to-Many)

---

# 17. LIST_LIKES

Likes on lists.

## Fields
- user_id (UUID, FK → users.id)
- list_id (UUID, FK → lists.id)
- created_at (timestamp)

---

# Relationship
USERS ⇄ LISTS (Many-to-Many)

---

# 18. NOTIFICATIONS

User notifications.

## Fields
- id (UUID, PK)
- recipient_id (UUID, FK → users.id)
- actor_id (UUID, FK → users.id)
- type (string)
- entity_type (string)
- entity_id (UUID)
- is_read (boolean)
- created_at (timestamp)

---

# Relationship
USERS → NOTIFICATIONS (One-to-Many)

---

# 19. ACTIVITY_FEED

User activity stream.

## Fields
- id (UUID, PK)
- user_id (UUID, FK → users.id)
- activity_type (string)
- entity_type (string)
- entity_id (UUID)
- created_at (timestamp)

---

# Relationship
USERS → ACTIVITY_FEED (One-to-Many)

---

# SUMMARY OF MAIN RELATIONSHIPS

- USERS ⇄ MOVIES → USER_MOVIES
- USERS ⇄ MOVIES → RATINGS
- USERS → REVIEWS → COMMENTS
- COMMENTS → COMMENTS (nested replies)
- USERS ⇄ USERS → FOLLOWS
- USERS → LISTS → LIST_MOVIES ⇄ MOVIES
- USERS ⇄ REVIEWS (likes)
- USERS ⇄ COMMENTS (likes)
- USERS → NOTIFICATIONS
- USERS → ACTIVITY_FEED