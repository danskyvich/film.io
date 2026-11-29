"use server"

import CreditsPage from "@/app/features/dashboard/movie/credits-page";
import { SearchParams } from "next/dist/server/request/search-params";
import { notFound, useParams } from "next/navigation";

export default async function CreditsFetch({ params}: {params: Promise<{ id: string }>; }) {

    const { id } = await params;
    const match = id.match(/\d+$/);
    const cleanedId = match ? Number(match[0]) : NaN;

    if (!Number.isInteger(cleanedId) || cleanedId <= 0) notFound();

    return <CreditsPage/>
}