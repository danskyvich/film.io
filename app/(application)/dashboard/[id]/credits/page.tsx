"use server"

import CreditsPage from "@/app/features/dashboard/movie/credits-page";
import { retrieveMovieCredits } from "@/app/features/dashboard/queries";
import { CrewRow } from "@/types";
import { notFound } from "next/navigation";

export default async function CreditsFetch({ params}: {params: Promise<{ id: string }>; }) {

    const { id } = await params;
    const match = id.match(/\d+$/);
    const cleanedId = match ? Number(match[0]) : NaN;

    if (!Number.isInteger(cleanedId) || cleanedId <= 0) notFound();

    // fetch cast and crew
    const response = await retrieveMovieCredits(cleanedId);

    if (!response.success) {
        throw new Error(response.error);
    } 

    const orderedCrewByDepartment: Record<string, CrewRow[]> = {};
    for (const crew of response.crewData) {
      (orderedCrewByDepartment[crew.department] ??= []).push(crew);
    }

    return <CreditsPage cast={response.castData} crew={orderedCrewByDepartment} movieName={response.movieName}/>
}