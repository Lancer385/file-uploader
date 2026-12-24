import { format, isToday, isYesterday, isThisYear } from "date-fns";

function formatDate(date) {
  const time = format(date, "hh:mm a").toLowerCase();

  if (isToday(date)) return time;
  if (isYesterday(date)) return `yesterday ${time}`;

  const pattern = isThisYear(date) ? "d MMM" : "d MMM yyyy";
  return `${format(date, pattern).toLowerCase()} ${time}`;
}

export default formatDate;
