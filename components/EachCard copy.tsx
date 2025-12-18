'use client'

import { useEffect, useRef, useState } from "react";

interface EachCardProps {
    title: any;
}


const calcTime = (stopWatch: any, stopWatchHelper: any, sessionPaused: any, sessionStart: any, whateverRef: any, timeName: string) => {

    let timePlacer = 1
    if (timeName == 'mins') {
        timePlacer = 60;
    }
    if (timeName == 'hrs') {
        timePlacer = 60 * 60;
    }


    stopWatch.current = Date.now() - stopWatchHelper.current;
    if (sessionPaused.current == 0)
        whateverRef.current.textContent = Math.floor(((Date.now() - sessionStart.current) / 1000) / timePlacer) % 60;
    else {
        whateverRef.current.textContent = Math.floor(((sessionPaused.current + stopWatch.current - sessionStart.current) / 1000) / timePlacer) % 60;
    }

}

export const EachCard: React.FC<EachCardProps> = ({ title }) => {

    const [clockState, setClockState] = useState('Start')

    const hoursRef = useRef<any>(null);
    const minsRef = useRef<any>(null);
    const secsRef = useRef<any>(null);
    const intervalRef = useRef<any>(null);

    const sessionStart = useRef<any>(0);
    const sessionPaused = useRef<any>(0);

    const stopWatchHelper = useRef<any>(0);
    const stopWatch = useRef<any>(0);

    useEffect(() => {
        console.info(title);
        const getIt = localStorage.getItem(title);
        if (getIt) {
            const val1 = JSON.parse(getIt)[0];
            console.info(val1);
            const val2 = JSON.parse(getIt)[1];
            console.info(val2);
            const val3 = JSON.parse(getIt)[2];
            console.info(val3);

            hoursRef.current.innerText = parseInt(val1)
            minsRef.current.innerText = parseInt(val2)
            secsRef.current.innerText = parseInt(val3)
        }

    }, [])

    const handleStopWatch = () => {
        if (clockState == 'Start') {
            setClockState('Stop');

            if (sessionStart.current == 0)
                sessionStart.current = Date.now();

            stopWatchHelper.current = Date.now();

            intervalRef.current = setInterval(() => {

                calcTime(stopWatch, stopWatchHelper, sessionPaused, sessionStart, secsRef, 'secs')
                calcTime(stopWatch, stopWatchHelper, sessionPaused, sessionStart, minsRef, 'mins')
                calcTime(stopWatch, stopWatchHelper, sessionPaused, sessionStart, hoursRef, 'hrs')

            }, 100) as any;
        }

        else {
            setClockState('Start');

            if (intervalRef.current)
                clearInterval(intervalRef.current)
            intervalRef.current = null;

            if (sessionPaused.current == 0)
                sessionPaused.current = Date.now();
            else
                sessionPaused.current += stopWatch.current

            localStorage.setItem(title, JSON.stringify([hoursRef.current.textContent, minsRef.current.textContent, secsRef.current.textContent]))
        }



    }



    return (
        <div className=" bg-gray-100 py-10 px-15 rounded-lg flex flex-col  gap-4 ">
            <label className=" text-xl  rounded-lg p-4">{title}</label>
            <button
                onClick={handleStopWatch}
                className="cursor-pointer bg-gray-300 rounded-lg p-2 hover:bg-black hover:text-white ">{clockState}</button>
            <label className=" text-xl rounded-lg p-4 text-center" ><label ref={hoursRef}>0</label>:<label ref={minsRef}>0</label>:<label ref={secsRef}>0</label></label>
            <button
                className="cursor-pointer  bg-red-300 rounded-lg hover:bg-red-600 w-auto self-center p-1 px-2 ">X</button>
        </div>
    );
}