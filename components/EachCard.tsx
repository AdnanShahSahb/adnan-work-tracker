'use client'

import { manageExpiry } from "@/utils/setExpiry";
import { useEffect, useRef, useState } from "react";

interface EachCardProps {
    title: any;
    setWorks: any;
    works: any;
}



export const EachCard: React.FC<EachCardProps> = ({ title, setWorks, works }) => {

    const [clockState, setClockState] = useState('Start');

    const intervalRef = useRef<any>(null);

    let [savedTime, setsavedTime] = useState(0);

    const startRef = useRef<any>(null)

    useEffect(() => {
        let savedTime = localStorage.getItem(`saving_${title}`) as any;
        if (savedTime) {
            savedTime = JSON.parse(savedTime)
            setsavedTime(savedTime)
        }
    }, [])

    const handleStopWatch = () => {
        const a = manageExpiry(title, setsavedTime) as any
        if (a == true)
            savedTime = 0

        if (clockState == 'Start') {

            setClockState('Stop');

            startRef.current = Date.now() - savedTime;

            intervalRef.current = setInterval(() => {

                setsavedTime(Date.now() - startRef.current);

            }, 500) as any;
        }

        else {
            setClockState('Start');

            if (intervalRef.current)
                clearInterval(intervalRef.current)
            intervalRef.current = null;

            localStorage.setItem(`saving_${title}`, JSON.stringify(savedTime))
        }

    }


    const ms = savedTime;
    const s = (Math.floor(ms / 1000) % 60);
    const m = Math.floor(ms / 1000 / 60) % 60;
    const h = Math.floor(ms / 1000 / 3600);


    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;
    return (
        <div className=" 
        
    bg-gray-100
    rounded-lg
    flex md:flex-col
    items-center
    justify-between
    gap-4
    p-4
    min-w-0
    flex-1

    min-h-0

    
        ">
            <label className=" text-xl  rounded-lg p-4 text-center">{title}</label>
            <button
                onClick={handleStopWatch}
                className="cursor-pointer bg-gray-300 rounded-lg p-2 hover:bg-black hover:text-white ">{clockState}</button>
            <label className=" text-xl rounded-lg p-4 text-center " ><span>{h}</span>:<span>{m}</span>:<span>{s}</span></label>
            <button
                onClick={(e) => {

                    const updatedWorks = works.filter((d: any) => {
                        if (d.title !== title)
                            return d;
                    })
                    setWorks(updatedWorks)

                    localStorage.setItem('theWorks', JSON.stringify(works.filter((d: any) => d.title !== title)))
                }}
                className="cursor-pointer  bg-red-300 rounded-lg hover:bg-red-600 w-auto self-center p-1 px-2 ">X</button>
        </div>
    );
}