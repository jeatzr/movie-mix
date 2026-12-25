# Glossary

## Domain
| Term | In code | Meaning |
|---|---|---|
| User | `user`, `uid` | A person who signs in with a Google account. |
| Title | `title`, `item` | A movie or TV show. |
| Title type | `type` | `movie` or `tv`. |
| Watchlist | `watchlist` | A user's personal collection of saved titles. |
| Provider | `provider` | A service where a title can be watched. |
| Region | `ES` | The country used to look up providers. |

## Viewing options (TMDB)
| Term | Meaning |
|---|---|
| `flatrate` | Included in a subscription. |
| `rent` | Available to rent. |
| `buy` | Available to buy. |
| `ads` | Available with advertisements. |
| `free` | Available for free. |

## Later (outside v1)
| Term | Meaning |
|---|---|
| Group | A set of users who share titles. |
| Recommendation | A title a user suggests to their group, with an optional note. |
| Status | A user's response: interested or already watched. |

## Technical terms
| Term | Meaning |
|---|---|
| TMDB | The Movie Database, the movie and TV data API. |
| JustWatch | The source of provider data supplied by TMDB. |
| Firebase Auth | The authentication service. |
| Firestore | Firebase's document database. |
| Collection / document | Roughly equivalent to a table / row in SQL. |
| Security rules | Rules that determine who can read and write Firestore data. |
| PWA | A website that can be installed on a mobile device. |
| Atomic Design | Organizing components into atoms, molecules, organisms, templates and pages. |
| BEM | A CSS naming convention: `block__element--modifier`. |
