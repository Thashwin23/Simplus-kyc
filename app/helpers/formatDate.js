import moment from "moment";

/**
 * Formats a date range into 'YYYY-MM-DD' format
 * @param {Array} values - Array of two date objects [startDate, endDate]
 * @returns {{ formattedStart: string, formattedEnd: string }}
 */
export function formatDateRange(values) {
  if (!values || !values[0] || !values[1]) {
    return { formattedStart: "", formattedEnd: "" };
  }

  const formattedStart = moment(values[0]).format("YYYY-MM-DD");
  const formattedEnd = moment(values[1]).format("YYYY-MM-DD");

  return { formattedStart, formattedEnd };
}
