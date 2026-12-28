"use client"

import { CastRow, OrderedCrew } from "@/types"
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

interface CreditsPageProps {
    crew: OrderedCrew,
    cast: CastRow[],
    movieName: string,
}

export default function CreditsPage({crew, cast, movieName}: CreditsPageProps) {

  useEffect(() => {
    document.title = movieName + " | credits"
  }, [movieName])

    const router = useRouter();
    return (
      <section className="flex flex-col w-full h-screen items-center py-30 text-xl overflow-x-hidden overflow-y-auto px-[5%] md:px-[10%] lg:px-[30%]">
        <div className="flex w-full h-fit gap-10 items-center justify-start duration-100 transition-all">
          <button
            type="button"
            onClick={() => router.back()}
            aria-label="Go back"
            className="hover:bg-gray-700/75 rounded-sm cursor-pointer p-2"
          >
            <ChevronLeft size={22} />
          </button>
          <h1 className="font-semibold font-mono text-3xl">{movieName}</h1>
        </div>

        {/* Cast */}
        <section className="grid w-full grid-cols-2 gap-y-3 pt-10">
          {cast.map((member) => (
            <div key={`${member.id}-${member.character}`} className="contents">
              <p className="font-bold text-[0.95rem]">{member.name}</p>
              <p className="font-normal text-gray-300 text-[0.95rem]">
                {member.character}
              </p>
            </div>
          ))}
        </section>
        {/* Crew */}
        <div className="flex flex-col w-full">
          {Object.entries(crew).map(([department, members]) => (
            <section key={department}>
              <h2 className="text-center font-semibold py-10">{department}</h2>

              <div className="grid grid-cols-2 w-full h-fit gap-y-3">
                {members.map((member) => (
                  <div className="contents" key={`${member.id}-${member.job}`}>
                    <p className="font-bold text-[0.95rem]">{member.name}</p>
                    <p className="font-normal text-gray-300 text-[0.95rem]">
                      {member.job}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </section>
    );
}