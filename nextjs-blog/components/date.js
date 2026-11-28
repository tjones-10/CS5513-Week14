import { parseISO, format } from 'date-fns';

export default function Date({ dateString }) {
  const date = parseISO(dateString.replace(' ', 'T'));
  return <time dateTime={dateString}>{format(date, 'LLLL d, yyyy')}</time>;
}
