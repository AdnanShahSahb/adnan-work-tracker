'use client'
import { useEffect, useRef, useState } from "react";

interface AddWorkProps {
    works: any;
    setWorks: any;
}

export const AddWork: React.FC<AddWorkProps> = ({ works, setWorks }) => {

    const addRef = useRef<any>(null)
    const handleAdding = () => {

        const exists = works.some((d: any) => d.title === addRef.current.value)
        if (exists) {
            alert('Duplicate work detected')
            return;
        }
        setWorks([...works, {
            title: addRef.current.value
        }])

        localStorage.setItem('theWorks', JSON.stringify([...works, {
            title: addRef.current.value
        }]))
    }


    return (
        <div className="flex flex-col sm:flex-row gap-2 w-full max-w-md">
            <input
                ref={addRef}
                type="text"
                placeholder="add new work"
                className="p-2 rounded-lg border w-full"
            />
            <button
                onClick={handleAdding}
                className="p-2 bg-gray-300 rounded-lg cursor-pointer w-full sm:w-auto">
                Add
            </button>
        </div>
    )
}