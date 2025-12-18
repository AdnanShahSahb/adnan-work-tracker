'use client'

import { useEffect, useState } from "react";
import { EachCard } from "./EachCard"


interface ClockCardsProps {
    works: any;
    setWorks: any;
    downloadableRef: any;
    setReady: any;
}

export const ClockCards: React.FC<ClockCardsProps> = ({ works, setWorks, downloadableRef, setReady }) => {

    useEffect(() => {
        setReady(true)
    }, [])


    return (
        <div
            ref={downloadableRef}
            className="
            
    flex flex-col
    md:flex-row md:flex-wrap
    gap-4 md:gap-5
    p-4 md:p-10
    w-full
    h-[80vh]
    overflow-hidden"
//             className="
//             flex
//             flex-col
//     md:flex-row md:flex-wrap
//   gap-5
//   bg-gray-50
//   p-5 md:p-10
//   w-full
//   h-[80vh]
//   overflow-hidden
//   border
//                    ">
>
            {works.map((task: any, index: any) => (
                <EachCard
                    key={index}
                    title={task.title}
                    setWorks={setWorks}
                    works={works}
                />
            ))}
        </div>
    )
}