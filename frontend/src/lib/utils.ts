export { cn } from "cn"

export const API_URL = import.meta.env.VITE_API_BASE_URL

export function getDates(year: number) {
  const dates = []
  // Start at Jan 1 in UTC
  const current = new Date(Date.UTC(year, 0, 1))

  while (current.getUTCFullYear() === year) {
    // toISOString() returns "YYYY-MM-DDTHH:mm:ss.sssZ"
    dates.push({
      date: current.toISOString().slice(0, 10),
      count: 0,
      level: 0,
    })

    current.setUTCDate(current.getUTCDate() + 1)
  }

  return dates
}
