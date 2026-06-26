# API Documentation
Generated from app/routers and app/schemas

## Schemas
### ActivityFeedBase
_Defined in `app\schemas\activity_feed.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `activity_type` | `str` | Yes | max_length=100 |
| `entity_type` | `Optional[str]` | No | None, max_length=100 |
| `entity_id` | `Optional[UUID]` | No | None |

### ActivityFeedCreate
_Defined in `app\schemas\activity_feed.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `activity_type` | `str` | Yes | max_length=100 |
| `entity_type` | `Optional[str]` | No | None, max_length=100 |
| `entity_id` | `Optional[UUID]` | No | None |

### ActivityFeedDetailResponse
_Defined in `app\schemas\activity_feed.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `activity_type` | `str` | Yes | max_length=100 |
| `entity_type` | `Optional[str]` | No | None, max_length=100 |
| `entity_id` | `Optional[UUID]` | No | None |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `user` | `Optional[dict]` | No | None |

### ActivityFeedResponse
_Defined in `app\schemas\activity_feed.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `activity_type` | `str` | Yes | max_length=100 |
| `entity_type` | `Optional[str]` | No | None, max_length=100 |
| `entity_id` | `Optional[UUID]` | No | None |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |

### CommentBase
_Defined in `app\schemas\comments.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `review_id` | `UUID` | Yes | - |
| `user_id` | `UUID` | Yes | - |
| `content` | `Optional[str]` | No | None |
| `parent_id` | `Optional[UUID]` | No | None |

### CommentCreate
_Defined in `app\schemas\comments.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `review_id` | `UUID` | Yes | - |
| `user_id` | `UUID` | Yes | - |
| `content` | `Optional[str]` | No | None |
| `parent_id` | `Optional[UUID]` | No | None |

### CommentDetailResponse
_Defined in `app\schemas\comments.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `review_id` | `UUID` | Yes | - |
| `user_id` | `UUID` | Yes | - |
| `content` | `Optional[str]` | No | None |
| `parent_id` | `Optional[UUID]` | No | None |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |
| `review` | `Optional[dict]` | No | None |
| `replies` | `Optional[List['CommentResponse']]` | No | [] |

### CommentLikeBase
_Defined in `app\schemas\comments.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `comment_id` | `UUID` | Yes | - |

### CommentLikeCreate
_Defined in `app\schemas\comments.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `comment_id` | `UUID` | Yes | - |

### CommentLikeResponse
_Defined in `app\schemas\comments.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `comment_id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |

### CommentResponse
_Defined in `app\schemas\comments.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `review_id` | `UUID` | Yes | - |
| `user_id` | `UUID` | Yes | - |
| `content` | `Optional[str]` | No | None |
| `parent_id` | `Optional[UUID]` | No | None |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |

### CommentUpdate
_Defined in `app\schemas\comments.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `content` | `Optional[str]` | No | None |

### FollowBase
_Defined in `app\schemas\follows.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `follower_id` | `UUID` | Yes | - |
| `following_id` | `UUID` | Yes | - |

### FollowCreate
_Defined in `app\schemas\follows.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `follower_id` | `UUID` | Yes | - |
| `following_id` | `UUID` | Yes | - |

### FollowDetailResponse
_Defined in `app\schemas\follows.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `follower_id` | `UUID` | Yes | - |
| `following_id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `follower` | `Optional[dict]` | No | None |
| `following` | `Optional[dict]` | No | None |

### FollowResponse
_Defined in `app\schemas\follows.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `follower_id` | `UUID` | Yes | - |
| `following_id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |

### GenreBase
_Defined in `app\schemas\genres.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `str` | Yes | max_length=100 |
| `slug` | `Optional[str]` | No | None, max_length=100 |

### GenreCreate
_Defined in `app\schemas\genres.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `str` | Yes | max_length=100 |
| `slug` | `Optional[str]` | No | None, max_length=100 |

### GenreDetailResponse
_Defined in `app\schemas\genres.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `str` | Yes | max_length=100 |
| `slug` | `Optional[str]` | No | None, max_length=100 |
| `id` | `int` | Yes | - |
| `movies` | `Optional[List]` | No | [] |

### GenreResponse
_Defined in `app\schemas\genres.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `str` | Yes | max_length=100 |
| `slug` | `Optional[str]` | No | None, max_length=100 |
| `id` | `int` | Yes | - |

### GenreUpdate
_Defined in `app\schemas\genres.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `Optional[str]` | No | None, max_length=100 |
| `slug` | `Optional[str]` | No | None, max_length=100 |

### ListBase
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `name` | `str` | Yes | max_length=255 |
| `description` | `Optional[str]` | No | None |
| `cover_image` | `Optional[str]` | No | None, max_length=255 |
| `visibility` | `str` | No | 'PUBLIC', max_length=20 |

### ListCreate
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `name` | `str` | Yes | max_length=255 |
| `description` | `Optional[str]` | No | None |
| `cover_image` | `Optional[str]` | No | None, max_length=255 |
| `visibility` | `str` | No | 'PUBLIC', max_length=20 |

### ListDetailResponse
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `name` | `str` | Yes | max_length=255 |
| `description` | `Optional[str]` | No | None |
| `cover_image` | `Optional[str]` | No | None, max_length=255 |
| `visibility` | `str` | No | 'PUBLIC', max_length=20 |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |
| `items` | `Optional[List]` | No | [] |

### ListLikeBase
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `list_id` | `UUID` | Yes | - |

### ListLikeCreate
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `list_id` | `UUID` | Yes | - |

### ListLikeResponse
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `list_id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |

### ListMovieBase
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `list_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `position` | `Optional[int]` | No | None |

### ListMovieCreate
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `list_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `position` | `Optional[int]` | No | None |

### ListMovieDetailResponse
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `list_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `position` | `Optional[int]` | No | None |
| `added_at` | `datetime` | Yes | - |
| `list` | `Optional[dict]` | No | None |
| `movie` | `Optional[dict]` | No | None |

### ListMovieResponse
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `list_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `position` | `Optional[int]` | No | None |
| `added_at` | `datetime` | Yes | - |

### ListMovieUpdate
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `position` | `Optional[int]` | No | None |

### ListResponse
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `name` | `str` | Yes | max_length=255 |
| `description` | `Optional[str]` | No | None |
| `cover_image` | `Optional[str]` | No | None, max_length=255 |
| `visibility` | `str` | No | 'PUBLIC', max_length=20 |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |

### ListUpdate
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `Optional[str]` | No | None, max_length=255 |
| `description` | `Optional[str]` | No | None |
| `cover_image` | `Optional[str]` | No | None, max_length=255 |
| `visibility` | `Optional[str]` | No | None, max_length=20 |

### MovieBase
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `title` | `str` | Yes | max_length=255 |
| `imdb_id` | `Optional[str]` | No | None, max_length=50 |
| `overview` | `Optional[str]` | No | None |
| `poster_url` | `Optional[str]` | No | None, max_length=255 |
| `backdrop_url` | `Optional[str]` | No | None, max_length=255 |
| `release_date` | `Optional[date]` | No | None |
| `runtime` | `Optional[int]` | No | None |
| `average_rating` | `Optional[float]` | No | None |
| `popularity` | `Optional[float]` | No | None |

### MovieCastBase
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `person_id` | `UUID` | Yes | - |
| `character_name` | `Optional[str]` | No | None, max_length=255 |

### MovieCastCreate
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `person_id` | `UUID` | Yes | - |
| `character_name` | `Optional[str]` | No | None, max_length=255 |

### MovieCastDetailResponse
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `person_id` | `UUID` | Yes | - |
| `character_name` | `Optional[str]` | No | None, max_length=255 |
| `movie` | `Optional[dict]` | No | None |
| `person` | `Optional[dict]` | No | None |

### MovieCastResponse
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `person_id` | `UUID` | Yes | - |
| `character_name` | `Optional[str]` | No | None, max_length=255 |

### MovieCastUpdate
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `character_name` | `Optional[str]` | No | None, max_length=255 |

### MovieCreate
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `title` | `str` | Yes | max_length=255 |
| `imdb_id` | `Optional[str]` | No | None, max_length=50 |
| `overview` | `Optional[str]` | No | None |
| `poster_url` | `Optional[str]` | No | None, max_length=255 |
| `backdrop_url` | `Optional[str]` | No | None, max_length=255 |
| `release_date` | `Optional[date]` | No | None |
| `runtime` | `Optional[int]` | No | None |
| `average_rating` | `Optional[float]` | No | None |
| `popularity` | `Optional[float]` | No | None |

### MovieDetailResponse
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `title` | `str` | Yes | max_length=255 |
| `imdb_id` | `Optional[str]` | No | None, max_length=50 |
| `overview` | `Optional[str]` | No | None |
| `poster_url` | `Optional[str]` | No | None, max_length=255 |
| `backdrop_url` | `Optional[str]` | No | None, max_length=255 |
| `release_date` | `Optional[date]` | No | None |
| `runtime` | `Optional[int]` | No | None |
| `average_rating` | `Optional[float]` | No | None |
| `popularity` | `Optional[float]` | No | None |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |
| `genres` | `Optional[List]` | No | [] |
| `casts` | `Optional[List]` | No | [] |
| `directors` | `Optional[List]` | No | [] |
| `ratings` | `Optional[List]` | No | [] |
| `reviews` | `Optional[List]` | No | [] |

### MovieDirectorBase
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `person_id` | `UUID` | Yes | - |

### MovieDirectorCreate
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `person_id` | `UUID` | Yes | - |

### MovieDirectorDetailResponse
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `person_id` | `UUID` | Yes | - |
| `movie` | `Optional[dict]` | No | None |
| `person` | `Optional[dict]` | No | None |

### MovieDirectorResponse
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `person_id` | `UUID` | Yes | - |

### MovieGenreBase
_Defined in `app\schemas\movies.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `genre_id` | `int` | Yes | - |

### MovieGenreCreate
_Defined in `app\schemas\movies.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `genre_id` | `int` | Yes | - |

### MovieGenreResponse
_Defined in `app\schemas\movies.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `movie_id` | `UUID` | Yes | - |
| `genre_id` | `int` | Yes | - |

### MovieResponse
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `title` | `str` | Yes | max_length=255 |
| `imdb_id` | `Optional[str]` | No | None, max_length=50 |
| `overview` | `Optional[str]` | No | None |
| `poster_url` | `Optional[str]` | No | None, max_length=255 |
| `backdrop_url` | `Optional[str]` | No | None, max_length=255 |
| `release_date` | `Optional[date]` | No | None |
| `runtime` | `Optional[int]` | No | None |
| `average_rating` | `Optional[float]` | No | None |
| `popularity` | `Optional[float]` | No | None |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |

### MovieUpdate
_Defined in `app\schemas\lists.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `title` | `Optional[str]` | No | None, max_length=255 |
| `imdb_id` | `Optional[str]` | No | None, max_length=50 |
| `overview` | `Optional[str]` | No | None |
| `poster_url` | `Optional[str]` | No | None, max_length=255 |
| `backdrop_url` | `Optional[str]` | No | None, max_length=255 |
| `release_date` | `Optional[date]` | No | None |
| `runtime` | `Optional[int]` | No | None |
| `average_rating` | `Optional[float]` | No | None |
| `popularity` | `Optional[float]` | No | None |

### NotificationBase
_Defined in `app\schemas\notifications.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `recipient_id` | `UUID` | Yes | - |
| `actor_id` | `Optional[UUID]` | No | None |
| `type` | `str` | Yes | max_length=100 |
| `entity_type` | `Optional[str]` | No | None, max_length=100 |
| `entity_id` | `Optional[UUID]` | No | None |
| `is_read` | `bool` | No | False |

### NotificationCreate
_Defined in `app\schemas\notifications.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `recipient_id` | `UUID` | Yes | - |
| `actor_id` | `Optional[UUID]` | No | None |
| `type` | `str` | Yes | max_length=100 |
| `entity_type` | `Optional[str]` | No | None, max_length=100 |
| `entity_id` | `Optional[UUID]` | No | None |
| `is_read` | `bool` | No | False |

### NotificationDetailResponse
_Defined in `app\schemas\notifications.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `recipient_id` | `UUID` | Yes | - |
| `actor_id` | `Optional[UUID]` | No | None |
| `type` | `str` | Yes | max_length=100 |
| `entity_type` | `Optional[str]` | No | None, max_length=100 |
| `entity_id` | `Optional[UUID]` | No | None |
| `is_read` | `bool` | No | False |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `recipient` | `Optional[dict]` | No | None |
| `actor` | `Optional[dict]` | No | None |

### NotificationResponse
_Defined in `app\schemas\notifications.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `recipient_id` | `UUID` | Yes | - |
| `actor_id` | `Optional[UUID]` | No | None |
| `type` | `str` | Yes | max_length=100 |
| `entity_type` | `Optional[str]` | No | None, max_length=100 |
| `entity_id` | `Optional[UUID]` | No | None |
| `is_read` | `bool` | No | False |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |

### NotificationUpdate
_Defined in `app\schemas\notifications.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `is_read` | `Optional[bool]` | No | None |

### PersonBase
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `str` | Yes | max_length=255 |
| `profile_image` | `Optional[str]` | No | None, max_length=255 |
| `biography` | `Optional[str]` | No | None |
| `birth_date` | `Optional[date]` | No | None |

### PersonCreate
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `str` | Yes | max_length=255 |
| `profile_image` | `Optional[str]` | No | None, max_length=255 |
| `biography` | `Optional[str]` | No | None |
| `birth_date` | `Optional[date]` | No | None |

### PersonDetailResponse
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `str` | Yes | max_length=255 |
| `profile_image` | `Optional[str]` | No | None, max_length=255 |
| `biography` | `Optional[str]` | No | None |
| `birth_date` | `Optional[date]` | No | None |
| `id` | `UUID` | Yes | - |
| `casts` | `Optional[List]` | No | [] |
| `directed` | `Optional[List]` | No | [] |

### PersonResponse
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `str` | Yes | max_length=255 |
| `profile_image` | `Optional[str]` | No | None, max_length=255 |
| `biography` | `Optional[str]` | No | None |
| `birth_date` | `Optional[date]` | No | None |
| `id` | `UUID` | Yes | - |

### PersonUpdate
_Defined in `app\schemas\persons.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `name` | `Optional[str]` | No | None, max_length=255 |
| `profile_image` | `Optional[str]` | No | None, max_length=255 |
| `biography` | `Optional[str]` | No | None |
| `birth_date` | `Optional[date]` | No | None |

### RatingBase
_Defined in `app\schemas\ratings.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `rating` | `float` | Yes | ge=0, le=10 |

### RatingCreate
_Defined in `app\schemas\ratings.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `rating` | `float` | Yes | ge=0, le=10 |

### RatingDetailResponse
_Defined in `app\schemas\ratings.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `rating` | `float` | Yes | ge=0, le=10 |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |
| `user` | `Optional[dict]` | No | None |
| `movie` | `Optional[dict]` | No | None |

### RatingResponse
_Defined in `app\schemas\ratings.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `rating` | `float` | Yes | ge=0, le=10 |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |

### RatingUpdate
_Defined in `app\schemas\ratings.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `rating` | `float` | Yes | ge=0, le=10 |

### ReviewBase
_Defined in `app\schemas\reviews.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `title` | `Optional[str]` | No | None, max_length=255 |
| `content` | `Optional[str]` | No | None |

### ReviewCreate
_Defined in `app\schemas\reviews.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `title` | `Optional[str]` | No | None, max_length=255 |
| `content` | `Optional[str]` | No | None |

### ReviewDetailResponse
_Defined in `app\schemas\reviews.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `title` | `Optional[str]` | No | None, max_length=255 |
| `content` | `Optional[str]` | No | None |
| `id` | `UUID` | Yes | - |
| `likes_count` | `int` | No | 0 |
| `comments_count` | `int` | No | 0 |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |
| `user` | `Optional[dict]` | No | None |
| `movie` | `Optional[dict]` | No | None |
| `comments` | `Optional[List]` | No | [] |

### ReviewLikeBase
_Defined in `app\schemas\review_likes.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `review_id` | `UUID` | Yes | - |

### ReviewLikeCreate
_Defined in `app\schemas\review_likes.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `review_id` | `UUID` | Yes | - |

### ReviewLikeDetailResponse
_Defined in `app\schemas\review_likes.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `review_id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `user` | `Optional[dict]` | No | None |
| `review` | `Optional[dict]` | No | None |

### ReviewLikeResponse
_Defined in `app\schemas\review_likes.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `review_id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |

### ReviewResponse
_Defined in `app\schemas\reviews.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `title` | `Optional[str]` | No | None, max_length=255 |
| `content` | `Optional[str]` | No | None |
| `id` | `UUID` | Yes | - |
| `likes_count` | `int` | No | 0 |
| `comments_count` | `int` | No | 0 |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |

### ReviewUpdate
_Defined in `app\schemas\reviews.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `title` | `Optional[str]` | No | None, max_length=255 |
| `content` | `Optional[str]` | No | None |

### TokenResponse
_Defined in `app\schemas\user.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `access_token` | `str` | Yes | - |
| `token_type` | `str` | No | 'bearer' |
| `user` | `UserResponse` | Yes | - |

### UserBase
_Defined in `app\schemas\user.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `username` | `str` | Yes | max_length=50, min_length=3 |
| `email` | `EmailStr` | Yes | - |
| `bio` | `Optional[str]` | No | None |
| `avatar_url` | `Optional[str]` | No | None |

### UserCreate
_Defined in `app\schemas\user.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `username` | `str` | Yes | max_length=50, min_length=3 |
| `email` | `EmailStr` | Yes | - |
| `bio` | `Optional[str]` | No | None |
| `avatar_url` | `Optional[str]` | No | None |
| `password` | `str` | Yes | min_length=8 |

### UserLogin
_Defined in `app\schemas\user.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `email` | `EmailStr` | Yes | - |
| `password` | `str` | Yes | - |

### UserMovieBase
_Defined in `app\schemas\user_movies.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `status` | `Optional[str]` | No | None, max_length=50 |
| `notes` | `Optional[str]` | No | None |

### UserMovieCreate
_Defined in `app\schemas\user_movies.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `status` | `Optional[str]` | No | None, max_length=50 |
| `notes` | `Optional[str]` | No | None |

### UserMovieDetailResponse
_Defined in `app\schemas\user_movies.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `status` | `Optional[str]` | No | None, max_length=50 |
| `notes` | `Optional[str]` | No | None |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `user` | `Optional[dict]` | No | None |
| `movie` | `Optional[dict]` | No | None |

### UserMovieResponse
_Defined in `app\schemas\user_movies.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `user_id` | `UUID` | Yes | - |
| `movie_id` | `UUID` | Yes | - |
| `status` | `Optional[str]` | No | None, max_length=50 |
| `notes` | `Optional[str]` | No | None |
| `id` | `UUID` | Yes | - |
| `created_at` | `datetime` | Yes | - |

### UserMovieUpdate
_Defined in `app\schemas\user_movies.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `status` | `Optional[str]` | No | None, max_length=50 |
| `notes` | `Optional[str]` | No | None |

### UserResponse
_Defined in `app\schemas\user.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `username` | `str` | Yes | max_length=50, min_length=3 |
| `email` | `EmailStr` | Yes | - |
| `bio` | `Optional[str]` | No | None |
| `avatar_url` | `Optional[str]` | No | None |
| `id` | `UUID` | Yes | - |
| `is_active` | `bool` | Yes | - |
| `created_at` | `datetime` | Yes | - |
| `updated_at` | `datetime` | Yes | - |

### UserUpdate
_Defined in `app\schemas\user.py`_

| Field | Type | Required | Default / Constraints |
| --- | --- | --- | --- |
| `username` | `Optional[str]` | No | None, max_length=50, min_length=3 |
| `email` | `Optional[EmailStr]` | No | None |
| `password` | `Optional[str]` | No | None, min_length=8 |
| `bio` | `Optional[str]` | No | None |
| `avatar_url` | `Optional[str]` | No | None |

## Endpoints
### `GET /activity-feeds/`
- **Source:** `app\routers\activity_feed.py`
- **Response model:** `List[ActivityFeedResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /activity-feeds/`
- **Source:** `app\routers\activity_feed.py`
- **Response model:** `ActivityFeedResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `ActivityFeedCreate`

### `DELETE /activity-feeds/{activity_feed_id}`
- **Source:** `app\routers\activity_feed.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `activity_feed_id`: `UUID` (path)

### `GET /activity-feeds/{activity_feed_id}`
- **Source:** `app\routers\activity_feed.py`
- **Response model:** `ActivityFeedDetailResponse`
- **Parameters:**
  - `activity_feed_id`: `UUID` (path)

### `PUT /activity-feeds/{activity_feed_id}`
- **Source:** `app\routers\activity_feed.py`
- **Response model:** `ActivityFeedResponse`
- **Request body:** `ActivityFeedCreate`
- **Parameters:**
  - `activity_feed_id`: `UUID` (path)

### `GET /comment-likes/`
- **Source:** `app\routers\comment_likes.py`
- **Response model:** `list[CommentLikeResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /comment-likes/`
- **Source:** `app\routers\comment_likes.py`
- **Response model:** `CommentLikeResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `CommentLikeCreate`

### `DELETE /comment-likes/{user_id}/{comment_id}`
- **Source:** `app\routers\comment_likes.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `user_id`: `UUID` (path)
  - `comment_id`: `UUID` (path)

### `GET /comment-likes/{user_id}/{comment_id}`
- **Source:** `app\routers\comment_likes.py`
- **Response model:** `CommentLikeResponse`
- **Parameters:**
  - `user_id`: `UUID` (path)
  - `comment_id`: `UUID` (path)

### `PUT /comment-likes/{user_id}/{comment_id}`
- **Source:** `app\routers\comment_likes.py`
- **Response model:** `CommentLikeResponse`
- **Request body:** `CommentLikeCreate`
- **Parameters:**
  - `user_id`: `UUID` (path)
  - `comment_id`: `UUID` (path)

### `GET /comments/`
- **Source:** `app\routers\comments.py`
- **Response model:** `List[CommentResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /comments/`
- **Source:** `app\routers\comments.py`
- **Response model:** `CommentResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `CommentCreate`

### `DELETE /comments/{comment_id}`
- **Source:** `app\routers\comments.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `comment_id`: `UUID` (path)

### `GET /comments/{comment_id}`
- **Source:** `app\routers\comments.py`
- **Response model:** `CommentDetailResponse`
- **Parameters:**
  - `comment_id`: `UUID` (path)

### `PUT /comments/{comment_id}`
- **Source:** `app\routers\comments.py`
- **Response model:** `CommentResponse`
- **Request body:** `CommentUpdate`
- **Parameters:**
  - `comment_id`: `UUID` (path)

### `GET /follows/`
- **Source:** `app\routers\follows.py`
- **Response model:** `list[FollowResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /follows/`
- **Source:** `app\routers\follows.py`
- **Response model:** `FollowResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `FollowCreate`

### `DELETE /follows/{follower_id}/{following_id}`
- **Source:** `app\routers\follows.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `follower_id`: `UUID` (path)
  - `following_id`: `UUID` (path)

### `GET /follows/{follower_id}/{following_id}`
- **Source:** `app\routers\follows.py`
- **Response model:** `FollowResponse`
- **Parameters:**
  - `follower_id`: `UUID` (path)
  - `following_id`: `UUID` (path)

### `PUT /follows/{follower_id}/{following_id}`
- **Source:** `app\routers\follows.py`
- **Response model:** `FollowResponse`
- **Request body:** `FollowCreate`
- **Parameters:**
  - `follower_id`: `UUID` (path)
  - `following_id`: `UUID` (path)

### `GET /genres/`
- **Source:** `app\routers\genres.py`
- **Response model:** `List[GenreResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /genres/`
- **Source:** `app\routers\genres.py`
- **Response model:** `GenreResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `GenreCreate`

### `DELETE /genres/{genre_id}`
- **Source:** `app\routers\genres.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `genre_id`: `int` (path)

### `GET /genres/{genre_id}`
- **Source:** `app\routers\genres.py`
- **Response model:** `GenreDetailResponse`
- **Parameters:**
  - `genre_id`: `int` (path)

### `PUT /genres/{genre_id}`
- **Source:** `app\routers\genres.py`
- **Response model:** `GenreResponse`
- **Request body:** `GenreUpdate`
- **Parameters:**
  - `genre_id`: `int` (path)

### `GET /list-likes/`
- **Source:** `app\routers\list_likes.py`
- **Response model:** `list[ListLikeResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /list-likes/`
- **Source:** `app\routers\list_likes.py`
- **Response model:** `ListLikeResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `ListLikeCreate`

### `DELETE /list-likes/{user_id}/{list_id}`
- **Source:** `app\routers\list_likes.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `user_id`: `UUID` (path)
  - `list_id`: `UUID` (path)

### `GET /list-likes/{user_id}/{list_id}`
- **Source:** `app\routers\list_likes.py`
- **Response model:** `ListLikeResponse`
- **Parameters:**
  - `user_id`: `UUID` (path)
  - `list_id`: `UUID` (path)

### `PUT /list-likes/{user_id}/{list_id}`
- **Source:** `app\routers\list_likes.py`
- **Response model:** `ListLikeResponse`
- **Request body:** `ListLikeCreate`
- **Parameters:**
  - `user_id`: `UUID` (path)
  - `list_id`: `UUID` (path)

### `GET /list-movies/`
- **Source:** `app\routers\list_movies.py`
- **Response model:** `List[ListMovieResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /list-movies/`
- **Source:** `app\routers\list_movies.py`
- **Response model:** `ListMovieResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `ListMovieCreate`

### `DELETE /list-movies/{list_id}/{movie_id}`
- **Source:** `app\routers\list_movies.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `list_id`: `UUID` (path)
  - `movie_id`: `UUID` (path)

### `GET /list-movies/{list_id}/{movie_id}`
- **Source:** `app\routers\list_movies.py`
- **Response model:** `ListMovieDetailResponse`
- **Parameters:**
  - `list_id`: `UUID` (path)
  - `movie_id`: `UUID` (path)

### `PUT /list-movies/{list_id}/{movie_id}`
- **Source:** `app\routers\list_movies.py`
- **Response model:** `ListMovieResponse`
- **Request body:** `ListMovieUpdate`
- **Parameters:**
  - `list_id`: `UUID` (path)
  - `movie_id`: `UUID` (path)

### `GET /lists/`
- **Source:** `app\routers\lists.py`
- **Response model:** `List[ListResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /lists/`
- **Source:** `app\routers\lists.py`
- **Response model:** `ListResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `ListCreate`

### `DELETE /lists/{list_id}`
- **Source:** `app\routers\lists.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `list_id`: `UUID` (path)

### `GET /lists/{list_id}`
- **Source:** `app\routers\lists.py`
- **Response model:** `ListDetailResponse`
- **Parameters:**
  - `list_id`: `UUID` (path)

### `PUT /lists/{list_id}`
- **Source:** `app\routers\lists.py`
- **Response model:** `ListResponse`
- **Request body:** `ListUpdate`
- **Parameters:**
  - `list_id`: `UUID` (path)

### `GET /movie-casts/`
- **Source:** `app\routers\movie_casts.py`
- **Response model:** `List[MovieCastResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /movie-casts/`
- **Source:** `app\routers\movie_casts.py`
- **Response model:** `MovieCastResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `MovieCastCreate`

### `DELETE /movie-casts/{movie_id}/{person_id}`
- **Source:** `app\routers\movie_casts.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `movie_id`: `UUID` (path)
  - `person_id`: `UUID` (path)

### `GET /movie-casts/{movie_id}/{person_id}`
- **Source:** `app\routers\movie_casts.py`
- **Response model:** `MovieCastDetailResponse`
- **Parameters:**
  - `movie_id`: `UUID` (path)
  - `person_id`: `UUID` (path)

### `PUT /movie-casts/{movie_id}/{person_id}`
- **Source:** `app\routers\movie_casts.py`
- **Response model:** `MovieCastResponse`
- **Request body:** `MovieCastUpdate`
- **Parameters:**
  - `movie_id`: `UUID` (path)
  - `person_id`: `UUID` (path)

### `GET /movie-directors/`
- **Source:** `app\routers\movie_directors.py`
- **Response model:** `List[MovieDirectorResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /movie-directors/`
- **Source:** `app\routers\movie_directors.py`
- **Response model:** `MovieDirectorResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `MovieDirectorCreate`

### `DELETE /movie-directors/{movie_id}/{person_id}`
- **Source:** `app\routers\movie_directors.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `movie_id`: `UUID` (path)
  - `person_id`: `UUID` (path)

### `GET /movie-directors/{movie_id}/{person_id}`
- **Source:** `app\routers\movie_directors.py`
- **Response model:** `MovieDirectorDetailResponse`
- **Parameters:**
  - `movie_id`: `UUID` (path)
  - `person_id`: `UUID` (path)

### `PUT /movie-directors/{movie_id}/{person_id}`
- **Source:** `app\routers\movie_directors.py`
- **Response model:** `MovieDirectorResponse`
- **Request body:** `MovieDirectorCreate`
- **Parameters:**
  - `movie_id`: `UUID` (path)
  - `person_id`: `UUID` (path)

### `GET /movie-genres/`
- **Source:** `app\routers\movie_genres.py`
- **Response model:** `List[MovieGenreResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /movie-genres/`
- **Source:** `app\routers\movie_genres.py`
- **Response model:** `MovieGenreResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `MovieGenreCreate`

### `DELETE /movie-genres/{movie_id}/{genre_id}`
- **Source:** `app\routers\movie_genres.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `movie_id`: `UUID` (path)
  - `genre_id`: `int` (path)

### `GET /movie-genres/{movie_id}/{genre_id}`
- **Source:** `app\routers\movie_genres.py`
- **Response model:** `MovieGenreResponse`
- **Parameters:**
  - `movie_id`: `UUID` (path)
  - `genre_id`: `int` (path)

### `PUT /movie-genres/{movie_id}/{genre_id}`
- **Source:** `app\routers\movie_genres.py`
- **Response model:** `MovieGenreResponse`
- **Request body:** `MovieGenreCreate`
- **Parameters:**
  - `movie_id`: `UUID` (path)
  - `genre_id`: `int` (path)

### `GET /movies/`
- **Source:** `app\routers\movies.py`
- **Response model:** `List[MovieResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /movies/`
- **Source:** `app\routers\movies.py`
- **Response model:** `MovieResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `MovieCreate`

### `DELETE /movies/{movie_id}`
- **Source:** `app\routers\movies.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `movie_id`: `UUID` (path)

### `GET /movies/{movie_id}`
- **Source:** `app\routers\movies.py`
- **Response model:** `MovieDetailResponse`
- **Parameters:**
  - `movie_id`: `UUID` (path)

### `PUT /movies/{movie_id}`
- **Source:** `app\routers\movies.py`
- **Response model:** `MovieResponse`
- **Request body:** `MovieUpdate`
- **Parameters:**
  - `movie_id`: `UUID` (path)

### `GET /notifications/`
- **Source:** `app\routers\notifications.py`
- **Response model:** `List[NotificationResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /notifications/`
- **Source:** `app\routers\notifications.py`
- **Response model:** `NotificationResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `NotificationCreate`

### `DELETE /notifications/{notification_id}`
- **Source:** `app\routers\notifications.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `notification_id`: `UUID` (path)

### `GET /notifications/{notification_id}`
- **Source:** `app\routers\notifications.py`
- **Response model:** `NotificationDetailResponse`
- **Parameters:**
  - `notification_id`: `UUID` (path)

### `PUT /notifications/{notification_id}`
- **Source:** `app\routers\notifications.py`
- **Response model:** `NotificationResponse`
- **Request body:** `NotificationUpdate`
- **Parameters:**
  - `notification_id`: `UUID` (path)

### `GET /persons/`
- **Source:** `app\routers\persons.py`
- **Response model:** `List[PersonResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /persons/`
- **Source:** `app\routers\persons.py`
- **Response model:** `PersonResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `PersonCreate`

### `DELETE /persons/{person_id}`
- **Source:** `app\routers\persons.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `person_id`: `UUID` (path)

### `GET /persons/{person_id}`
- **Source:** `app\routers\persons.py`
- **Response model:** `PersonDetailResponse`
- **Parameters:**
  - `person_id`: `UUID` (path)

### `PUT /persons/{person_id}`
- **Source:** `app\routers\persons.py`
- **Response model:** `PersonResponse`
- **Request body:** `PersonUpdate`
- **Parameters:**
  - `person_id`: `UUID` (path)

### `GET /ratings/`
- **Source:** `app\routers\ratings.py`
- **Response model:** `List[RatingResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /ratings/`
- **Source:** `app\routers\ratings.py`
- **Response model:** `RatingResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `RatingCreate`

### `DELETE /ratings/{rating_id}`
- **Source:** `app\routers\ratings.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `rating_id`: `UUID` (path)

### `GET /ratings/{rating_id}`
- **Source:** `app\routers\ratings.py`
- **Response model:** `RatingDetailResponse`
- **Parameters:**
  - `rating_id`: `UUID` (path)

### `PUT /ratings/{rating_id}`
- **Source:** `app\routers\ratings.py`
- **Response model:** `RatingResponse`
- **Request body:** `RatingUpdate`
- **Parameters:**
  - `rating_id`: `UUID` (path)

### `GET /review-likes/`
- **Source:** `app\routers\review_likes.py`
- **Response model:** `list[ReviewLikeResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /review-likes/`
- **Source:** `app\routers\review_likes.py`
- **Response model:** `ReviewLikeResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `ReviewLikeCreate`

### `DELETE /review-likes/{user_id}/{review_id}`
- **Source:** `app\routers\review_likes.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `user_id`: `UUID` (path)
  - `review_id`: `UUID` (path)

### `GET /review-likes/{user_id}/{review_id}`
- **Source:** `app\routers\review_likes.py`
- **Response model:** `ReviewLikeResponse`
- **Parameters:**
  - `user_id`: `UUID` (path)
  - `review_id`: `UUID` (path)

### `PUT /review-likes/{user_id}/{review_id}`
- **Source:** `app\routers\review_likes.py`
- **Response model:** `ReviewLikeResponse`
- **Request body:** `ReviewLikeCreate`
- **Parameters:**
  - `user_id`: `UUID` (path)
  - `review_id`: `UUID` (path)

### `GET /reviews/`
- **Source:** `app\routers\reviews.py`
- **Response model:** `List[ReviewResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /reviews/`
- **Source:** `app\routers\reviews.py`
- **Response model:** `ReviewResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `ReviewCreate`

### `DELETE /reviews/{review_id}`
- **Source:** `app\routers\reviews.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `review_id`: `UUID` (path)

### `GET /reviews/{review_id}`
- **Source:** `app\routers\reviews.py`
- **Response model:** `ReviewDetailResponse`
- **Parameters:**
  - `review_id`: `UUID` (path)

### `PUT /reviews/{review_id}`
- **Source:** `app\routers\reviews.py`
- **Response model:** `ReviewResponse`
- **Request body:** `ReviewUpdate`
- **Parameters:**
  - `review_id`: `UUID` (path)

### `GET /user-movies/`
- **Source:** `app\routers\user_movies.py`
- **Response model:** `List[UserMovieResponse]`
- **Parameters:**
  - `skip`: `int` (query), default=0
  - `limit`: `int` (query), default=100

### `POST /user-movies/`
- **Source:** `app\routers\user_movies.py`
- **Response model:** `UserMovieResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `UserMovieCreate`

### `DELETE /user-movies/{user_movie_id}`
- **Source:** `app\routers\user_movies.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`
- **Parameters:**
  - `user_movie_id`: `UUID` (path)

### `GET /user-movies/{user_movie_id}`
- **Source:** `app\routers\user_movies.py`
- **Response model:** `UserMovieDetailResponse`
- **Parameters:**
  - `user_movie_id`: `UUID` (path)

### `PUT /user-movies/{user_movie_id}`
- **Source:** `app\routers\user_movies.py`
- **Response model:** `UserMovieResponse`
- **Request body:** `UserMovieUpdate`
- **Parameters:**
  - `user_movie_id`: `UUID` (path)

### `GET /users/`
- **Source:** `app\routers\user.py`
- **Response model:** `UserResponse`

### `POST /users/login`
- **Source:** `app\routers\user.py`
- **Response model:** `TokenResponse`
- **Request body:** `UserLogin`

### `DELETE /users/me`
- **Source:** `app\routers\user.py`
- **Response model:** `None`
- **Status code:** `status.HTTP_204_NO_CONTENT`

### `PUT /users/me`
- **Source:** `app\routers\user.py`
- **Response model:** `UserResponse`
- **Request body:** `UserUpdate`

### `POST /users/register`
- **Source:** `app\routers\user.py`
- **Response model:** `TokenResponse`
- **Status code:** `status.HTTP_201_CREATED`
- **Request body:** `UserCreate`

### `GET /users/{user_id}`
- **Source:** `app\routers\user.py`
- **Response model:** `UserResponse`
- **Parameters:**
  - `user_id`: `str` (path)
