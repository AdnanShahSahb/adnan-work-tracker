'use client'

import { useEffect, useRef, useState } from "react"
import { AddWork } from "./AddWork"
import { ClockCards } from "./ClockCards"
import { DownloadButton } from "./DownloadButton"


export const ClockFolio = () => {


    const [works, setWorks] = useState(
        localStorage.getItem('theWorks') ? JSON.parse(localStorage.getItem('theWorks') as any)
            :
            [
                // {
                //     title: 'Leetcode',
                // },
                // {
                //     title: 'Concepts',
                // },
                // {
                //     title: 'THREE.JS Course',
                // },
                // {
                //     title: 'Thesis',
                // },
            ]
    )

    const downloadableRef = useRef(null);

    const [ready, setReady] = useState(false);
    useEffect(() => {
    }, [ready])

    const [mounted, setMounted] = useState(false);
    useEffect(() => {
        setMounted(true);
    }, []);
    if (!mounted) return null;
    else
        return (
            <>
                <AddWork works={works} setWorks={setWorks} />

                <ClockCards works={works} setWorks={setWorks} downloadableRef={downloadableRef} setReady={setReady} />

                {downloadableRef.current &&
                    <DownloadButton downloadableRef={downloadableRef} />
                }
            </>
        )
}