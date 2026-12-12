
import React, { useEffect, useState } from 'react'

const Timer = () => {

    const [seconds, setSeconds] = useState(0)
    const [isRunning, setIsRunning] = useState(false)

    // Timer logic
    useEffect(() => {

        let interval

        if (isRunning) {

            interval = setInterval(() => {

                setSeconds(prev => prev + 1)

            }, 10)

        }

        // Clear interval
        return () => {
            clearInterval(interval)
        }

    }, [isRunning])


    // Start
    const handleStart = () => {
        setIsRunning(true)
    }


    // Pause
    const handlePause = () => {
        setIsRunning(false)
    }


    // Resume
    const handleResume = () => {
        setIsRunning(true)
    }


    // Reset
    const handleReset = () => {
        setIsRunning(false)
        setSeconds(0)
    }


    // Convert seconds into HH:MM:SS
    const formatTime = () => {

        const hours = Math.floor(seconds / 3600)

        const minutes = Math.floor((seconds % 3600) / 60)

        const secs = seconds % 60

        return (
            `${String(hours).padStart(2, '0')}:` +
            `${String(minutes).padStart(2, '0')}:` +
            `${String(secs).padStart(2, '0')}`
        )

    }


    return (

        <div className="text-center mt-10">

            <h1 className="text-3xl font-bold">
                STOPWATCH
            </h1>

            <h2 className="text-4xl font-bold my-8">
                {formatTime()}
            </h2>

            <div className="flex justify-center gap-4">

                <button
                    onClick={handleStart}
                    disabled={isRunning}
                    className="bg-green-500 text-white px-5 py-2 rounded disabled:opacity-50"
                >
                    Start
                </button>

                <button
                    onClick={handlePause}
                    disabled={!isRunning}
                    className="bg-yellow-500 text-white px-5 py-2 rounded disabled:opacity-50"
                >
                    Pause
                </button>

            </div>

            <div className="flex justify-center gap-4 mt-4">

                <button
                    onClick={handleResume}
                    disabled={isRunning || seconds === 0}
                    className="bg-blue-500 text-white px-5 py-2 rounded disabled:opacity-50"
                >
                    Resume
                </button>

                <button
                    onClick={handleReset}
                    className="bg-red-500 text-white px-5 py-2 rounded"
                >
                    Reset
                </button>

            </div>

        </div>

    )

}

export default Timer
