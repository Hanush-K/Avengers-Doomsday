import { useEffect, useState } from 'react';

/**
 * Computes remaining days, hours, minutes, and seconds until `targetMs`.
 * Clamps safely at zero if the target timestamp is invalid or reached/passed.
 *
 * @param {number} targetMs
 */
function calculateTimeLeft(targetMs) {
  if (!Number.isFinite(targetMs)) {
    return {
      totalSeconds: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true,
    };
  }

  const diffMs = targetMs - Date.now();
  if (diffMs <= 0) {
    return {
      totalSeconds: 0,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isExpired: true,
    };
  }

  // Ceil ensures the final second counts 1 -> completion without flashing 00:00:00:00
  const totalSeconds = Math.ceil(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    totalSeconds,
    days,
    hours,
    minutes,
    seconds,
    isExpired: false,
  };
}

/**
 * Live countdown hook synchronized to an explicit ISO-8601 timestamp.
 * Polls at 250ms and updates React state only when the displayed second or
 * completion state changes, avoiding drift and ensuring instant zero transition.
 *
 * @param {string} targetIso
 */
export function useCountdown(targetIso) {
  const targetMs = Date.parse(targetIso);
  const [timeLeft, setTimeLeft] = useState(() => calculateTimeLeft(targetMs));

  useEffect(() => {
    setTimeLeft(calculateTimeLeft(targetMs));

    const intervalId = window.setInterval(() => {
      const next = calculateTimeLeft(targetMs);
      setTimeLeft((prev) => {
        if (
          prev.totalSeconds === next.totalSeconds &&
          prev.isExpired === next.isExpired
        ) {
          return prev;
        }
        return next;
      });
    }, 250);

    return () => window.clearInterval(intervalId);
  }, [targetMs]);

  return timeLeft;
}
