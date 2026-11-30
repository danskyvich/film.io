"use client";

import { addRating, deleteRating } from "@/app/features/ratings/actions";
import RatingsButton from "@/app/features/ratings/components/ratings-button";
// movie-card.tsx
import {
  addMovieToWatchlist,
  deleteMovieFromWatchlist,
} from "@/app/features/watchlist/actions";
import WatchlistButton from "@/app/features/watchlist/components/watchlist-button";
import { MovieItem, Rating } from "@/types";
import { ArrowUpRight, X } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useOptimistic, useTransition } from "react";

export default function MovieModal({
  action,
  inWatchlist = false,
  inRatings = false,
  movie,
  rating,
}: {
  inWatchlist?: boolean;
  inRatings?: boolean;
  action: "logged-out" | "logged-in";
  movie: MovieItem;
  rating: number;
}) {

  // states
  const router = useRouter();
  const [optimisticWatchlist, setOptimisticWatchlist] = useOptimistic(
    inWatchlist,
    (_current, next: boolean) => next,
  );
  const [optimisticRatings, setOptimisticRatings] = useOptimistic(
    inRatings,
    (_current, next: boolean) => next,
  )
  const [isPending, startTransition] = useTransition();

  // closes modal using either x or ESC keys
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") router.back();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [router]);

  // handle watchlist
  const handleWatchlistToggle = () => {
    startTransition(async () => {
      const next = !optimisticWatchlist;
      setOptimisticWatchlist(next);

      try {
        const result = next
          ? await addMovieToWatchlist(String(movie.id))
          : await deleteMovieFromWatchlist(String(movie.id));
        if (!result.success) {
          console.error(result.error);
          // TODO: add a component here that displays error messages
        }
      } catch (err) {
        console.error(err);
      }
    });
  };

  // handle ratings
  const handleAddRating = async (rating: number): Promise<{ success: boolean }> => {
    try {
      const response = await addRating(rating as Rating, String(movie.id));

      if (!response.success) {
        console.error(response.error);
        return { success: false };
      }

      startTransition(() => setOptimisticRatings(true));
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false}
    }
  };

  const handleRemoveRating = async (): Promise<{ success: boolean }> => {
    try {
      const response = await deleteRating(String(movie.id));

      if (!response.success) {
        console.error(response.error);
        return { success: false };
      }

      startTransition(() => setOptimisticRatings(false));
      return { success: true };
    } catch (err) {
      console.error(err);
      return { success: false };
    }
  };

  return (
    <article
      className="fixed inset-0 z-40 flex items-center justify-center bg-black/50"
      role="dialog"
      aria-labelledby={`${movie.title}`}
      aria-modal={true}
    >
      <div
        className="flex w-120 md:w-150 flex-col gap-3 rounded-lg border border-white/35 bg-black p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col sm:flex-row w-full h-fit rounded-l gap-5">
          <div className="relative w-full h-80 sm:h-auto sm:w-55 sm:aspect-2/3">
            <Image
              src={movie.poster_path!}
              alt={movie.title}
              fill
              className="object-cover"
              sizes="(min-width: 640px) 220px, 100vw"
            />
            <div className="absolute inset-0 z-10 bg-linear-180 from-transparent to-black/55" />
          </div>

          <div className="flex flex-col w-full h-full">
            <div className="flex w-full justify-between items-center">
              <h1 className="text-lg sm:text-xl md:text-2xl font-sans font-semibold text-white">
                {movie.title}
              </h1>
              <button type="button" aria-label="Close">
                <X
                  size={18}
                  className="min-w-5 h-auto cursor-pointer ml-5"
                  aria-label="Close"
                  onClick={() => router.back()}
                />
              </button>
            </div>

            <div className="flex gap-1 sm:gap-3 mt-1 items-center overflow-x-auto overflow-y-hidden">
              {movie.genres?.length !== 0 &&
                movie.genres?.map((genre) => (
                  <p
                    className="border font-semibold px-1 sm:px-2 shadow-md py-1 text-[0.75rem] sm:text-sm line-clamp-1 rounded-sm bg-yellow-400 text-black"
                    key={genre}
                  >
                    {genre}
                  </p>
                ))}
            </div>

            <p className="text-[0.75rem] sm:text-sm text-white/95 mt-3">
              {movie.overview}
            </p>
          </div>
        </div>

        {/* Votes, Rating, Language, Release_date */}
        <div className="flex flex-col w-full h-fit">
          <div className="flex flex-row gap-2 w-full border-y border-slate-600/75 my-2 py-1 tracking-tight items-center justify-center">
            <p className="font-semibold text-sm">
              <span className="hidden sm:inline">Votes:</span>
              <span className="font-light inline">{movie.vote_count}</span>
            </p>
            <p>•</p>
            <p className="font-semibold text-sm">
              <span className="hidden sm:inline">Rating:</span>
              <span className="font-light inline">
                {Math.floor(movie.vote_average)}/10
              </span>
            </p>
            <p>•</p>
            <p className="font-semibold text-sm">
              <span className="hidden sm:inline">Language: </span>
              <span className="font-light uppercase inline">
                {movie.original_language}
              </span>
            </p>
            <p>•</p>
            <p className="font-semibold text-sm">
              <span className="hidden sm:inline">Release: </span>
              <span className="font-light inline">{movie.release_date}</span>
            </p>
          </div>
          <div className="flex w-full h-fit gap-1 sm:gap-2 md:gap-3 lg:gap-4 items-center">
            {action === "logged-in" ? (
              <>
                {/* Add to watchlist */}
                <WatchlistButton
                  state={optimisticWatchlist}
                  onClick={handleWatchlistToggle}
                  disabled={isPending}
                  className="w-fit"
                  textClassName="hidden sm:inline"
                />

                {/* Rating button */}
                <RatingsButton
                  isRated={inRatings}
                  rating={rating}
                  state={optimisticRatings}
                  disabled={isPending}
                  onConfirm={handleAddRating}
                  onRemove={handleRemoveRating}
                  textClassName="hidden sm:inline"
                />
                <a
                  href={`/dashboard/${movie.id}`}
                  className="flex text-sm text-yellow-400 border border-yellow-400 rounded-2xl px-3 py-2 hover:bg-yellow-400/25 hover:text-yellow-400 active:bg-yellow-400 active:text-black cursor-pointer transition-all duration-100"
                >
                  <ArrowUpRight size={18} className="h-auto" />
                  <span className="hidden sm:inline">Visit movie page</span>
                </a>
              </>
            ) : (
              <a
                href={`/dashboard/${movie.id}`}
                className="flex text-sm text-yellow-400 border border-yellow-400 rounded-2xl px-3 py-2 hover:bg-yellow-400/25 active:bg-yellow-400 hover:text-yellow-400 active:text-black cursor-pointer transition-all duration-100"
              >
                <ArrowUpRight size={18} className="h-auto" />
                <span className="hidden sm:inline line-clamp-1">Visit movie page</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
