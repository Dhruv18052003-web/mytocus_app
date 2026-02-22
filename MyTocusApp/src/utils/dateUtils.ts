import {format, formatDistanceToNow, isToday, isTomorrow, isPast, differenceInDays, startOfDay} from 'date-fns';

export const formatDateTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return format(d, 'dd/MM/yyyy hh:mm a');
};

export const formatRelativeTime = (date: string | Date): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return formatDistanceToNow(d, {addSuffix: true});
};

export const getDueDateDisplay = (dueDate: string | null, isCompleted: boolean): {text: string; color: string} | null => {
  if (!dueDate) {
    return null;
  }
  const date = startOfDay(new Date(dueDate));
  const today = startOfDay(new Date());

  if (!isCompleted && isPast(date) && !isToday(date)) {
    return {text: 'Overdue', color: '#EF4444'};
  }
  if (isToday(date)) {
    return {text: 'Today', color: '#F59E0B'};
  }
  if (isTomorrow(date)) {
    return {text: 'Tomorrow', color: '#3B82F6'};
  }

  const days = differenceInDays(date, today);
  if (days <= 7) {
    return {text: `In ${days} days`, color: '#3B82F6'};
  }

  return {text: format(date, 'dd/MM/yyyy'), color: '#6B7280'};
};
