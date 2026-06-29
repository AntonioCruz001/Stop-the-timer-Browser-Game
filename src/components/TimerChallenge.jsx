import { useRef, useState } from "react"
import ResultModal from "./ResultModal"

export default function TimerChallernge({ title, targeTime }) {
    const timer = useRef();
    const dialog = useRef();

    const [timeRemaining, setTimeRemaining] = useState(targeTime * 1000);

    const timerIsaActive = timeRemaining > 0 && timeRemaining < targeTime * 1000;

    if (timeRemaining <= 0) {
        clearInterval(timer.current);
        dialog.current.open();
    }

    function handleReset() {
        setTimeRemaining(targeTime * 1000);
    }

    function handleStart() {
        timer.current = setInterval(() => {
            setTimeRemaining(prevTimeRemaining => prevTimeRemaining - 10);
        }, 10);

        // setTimerStarted(true)
    }

    function handleStop() {
        dialog.current.open();
        clearInterval(timer.current);
    }

    return (
        <>
            {/* este "dialog" é enviado ao Componente, e o showModal é ativado no ResultModal
            apenas após handleStart
        */}
            <ResultModal
                ref={dialog}
                targetTime={targeTime}
                remainingTime={timeRemaining}
                onReset={handleReset} 
                />
            <section className="challenge">
                <h2>{title}</h2>

                <p className="challenge-time">
                    {targeTime} second{targeTime > 1 ? 's' : ''}
                </p>
                <p>
                    <button onClick={timerIsaActive ? handleStop : handleStart}>
                        {timerIsaActive ? 'stop' : 'start'} Challenge
                    </button>
                </p>
                <p className={timerIsaActive ? 'active' : undefined}>
                    {timerIsaActive ? 'Time is Running...' : 'Timer inactive'}
                </p>
            </section>
        </>
    )
}
