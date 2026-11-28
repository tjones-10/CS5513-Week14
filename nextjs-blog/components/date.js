import { parseISO, format } from 'date-fns';

// Parse a CMS date string and display it in a human-readable format.
export default function Date({ dateString }) {
  const date = parseISO(dateString.replace(' ', 'T'));
  return <time dateTime={dateString}>{format(date, 'LLLL d, yyyy')}</time>;
}
