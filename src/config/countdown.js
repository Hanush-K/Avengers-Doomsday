/**
 * Countdown target configuration.
 *
 * Official Target: 18 December 2026, 10:30 AM IST (Asia/Kolkata, UTC+05:30).
 * Using an explicit UTC offset ensures identical remaining time for all visitors
 * regardless of their local device timezone.
 */
export const COUNTDOWN_CONFIG = {
  targetTimestampISO: '2026-12-18T10:30:00+05:30',
  timezone: 'Asia/Kolkata',
  arrivalMessage: 'THE DOOM HAS ARRIVED',
};
