'use client';

import { FC, useEffect, useState } from 'react';
import clsx from 'clsx';
import { PiTimerFill } from 'react-icons/pi';
import { formatTime } from '@/utils/format-time';

import css from './Timer.module.css';

interface TimerProps {
  initialSeconds: number;
}

const Timer: FC<TimerProps> = ({ initialSeconds }) => {
  const [timeLeft, setTimeLeft] = useState(initialSeconds);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timerId = setInterval(() => {
      setTimeLeft((prevTime) => prevTime - 1);
    }, 1000);

    return () => clearInterval(timerId);
  }, [timeLeft]);

  return (
    <div
      className={clsx(
        css.border_transition,
        'border-transition w-[70px] max-sm:w-[64px] h-[22px] inline-block rounded-2xl border border-timer-border bg-timer-background backdrop-blur-[6px]',
      )}>
      <span className='flex justify-center items-center gap-1 text-[10px] h-full text-white'>
        <PiTimerFill />
        {formatTime(timeLeft)}
      </span>
    </div>
  );
};

export default Timer;
