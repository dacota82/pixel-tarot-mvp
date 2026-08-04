/**
 * Korean-friendly date/time labels for Reading History.
 */
export function formatReadingDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '날짜 없음';

  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startTarget = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate(),
  );
  const dayDiff = Math.round(
    (startToday.getTime() - startTarget.getTime()) / (24 * 60 * 60 * 1000),
  );

  const month = date.getMonth() + 1;
  const day = date.getDate();
  const base = `${month}월 ${day}일`;

  if (dayDiff === 0) return `오늘, ${base}`;
  if (dayDiff === 1) return `어제, ${base}`;
  return base;
}

export function formatReadingTime(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';

  const hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, '0');
  const period = hours < 12 ? '오전' : '오후';
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${period} ${hour12}:${minutes}`;
}

export function formatReadingDateTime(iso: string): string {
  return `${formatReadingDate(iso)} ${formatReadingTime(iso)}`.trim();
}
