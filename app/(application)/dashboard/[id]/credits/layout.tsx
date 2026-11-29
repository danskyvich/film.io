import { Suspense } from "react";
import CreditsFetch from "./page";

export default async function CreditsLayout({children}: {children: React.ReactNode}) {

    return <Suspense fallback={null}>{children}</Suspense>
}