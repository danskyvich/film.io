export type Genre = {
    id: number,
    title: string
}

type ProductionCompanies = {
    id: number,
    logo_path: string | null,
    name: string,
    origin_country: string
}

export type Rating = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type TMDBImageSizes = "w185" | "w500" | "original";

// MOVIE TYPES
// carousels
export type MovieItem = {
    id: number,
    title: string,
    poster_path: string | null,
    release_date: string | null,
    vote_average: number,
    vote_count: number,
    popularity: number,
    overview: string,
    original_language: string,
    genres: string[],
    production_companies: ProductionCompanies[],
    ratings: number,
}

// movie_modal
export type MovieSummary = MovieItem & {
    runtime: number | null,
    tagline: string | null,
}

// movie_page
export type MovieFull = MovieSummary & {
    adult: boolean,
    origin_country: string[],
    homepage: string | null,
    budget: number,
    revenue: number,
    production_companies: ProductionCompanies[],
    production_countries: string[],
    
}

export type AggregatedGenres = Omit<MovieItem, 'genres'> & {
    rn: string,
    genres_id: number,
    genres_title: string,
}

//! the structure of the movie the TMDB sends 
export type TMDBSeedScript = Omit<MovieFull, 'genres' | 'production_countries'> & {
    genres: { id: number, name: string }[],
    production_countries: { iso_3166_1: string, name: string}[],
}

export const FEATURED = [
    "Action",
    "Adventure",
    "Animation",
    "Comedy",
    "Crime",
    "Documentary",
    "Drama",
    "Family",
    "Fantasy",
    "History",
    "Horror",
    "Music",
    "Mystery",
    "Romance",
    "Science Fiction",
    "Thriller",
    "War",
  ];

  export type OnboardingMovie = {
    id: number,
    title: string,
    release_date: string,
    poster_path: string,
    genre_id: number,
   }

   export type RecommendedFilm = {
    film_id: number,
    score: number
   }

   export type RatingsWatchlistRow = MovieItem & {created_at: string}

   export type PaginationCursor = {
    created_at: string,
    movie_id: number,
   }

   // Credits
   export type Person = {
    id: number,
    name: string,
    profile_path: string | null,
    gender: number,
   }

   export type Cast = Omit<Person, "profile_path"> & {
        character: string,
        order: number
   }

   export type Crew = Omit<Person, "profile_path"> & {
        job: string,
        department: string,
   }

   export type CastFull = Person & Cast & {
    credit_id: string,
    profile_path: string | null,
    cast_id: number,
   }
   export type CrewFull = Person & Crew & {
    credit_id: string,
    profile_path: string | null,
   }

   export type CastRow = Omit<Cast, "gender">
   export type CrewRow = Omit<Crew, "profile_path" | "gender">
   export type OrderedCrew = Record<string, Omit<CrewRow, "department">[]>;
   
   export type MovieCredits = {
    id: number,
    cast: Cast[],
    crew: Crew[],
   }

   // CAST and CREW combined
   export type MoviePerson = Omit<Person, "gender"> 

   