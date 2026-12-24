import { format, isThisYear } from "date-fns";

function formatDate(date) {
  const pattern = isThisYear(date) ? "d MMM" : "d MMM yyyy";
  return format(date, pattern).toLowerCase();
}

export default formatDate;
