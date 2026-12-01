import { PLOTLY_WEEKLY_COMMITS } from "@/lib/commits-data"

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
]
const BAR_SLOT = 10
const BAR_WIDTH = 8
const CHART_HEIGHT = 100

type MonthlyCount = { year: number; month: number; count: number }

/**
 * Sums weekly commit counts into calendar months, counting each week in the
 * month of its starting Sunday.
 * @param weeks Pairs of ISO week start date and commit count.
 * @returns One entry per month, in order.
 */
function binByMonth(weeks: typeof PLOTLY_WEEKLY_COMMITS): MonthlyCount[] {
  const months = new Map<string, MonthlyCount>()
  weeks.forEach(([iso, count]) => {
    const [year, month] = iso.split("-").map(Number)
    const key = `${year}-${month}`
    const entry = months.get(key) ?? { year, month: month - 1, count: 0 }
    entry.count += count
    months.set(key, entry)
  })
  return [...months.values()]
}

const MONTHLY_COMMITS = binByMonth(PLOTLY_WEEKLY_COMMITS)
const MAX_COUNT = Math.max(...MONTHLY_COMMITS.map(({ count }) => count))
const formatMonth = ({ year, month }: MonthlyCount) =>
  `${MONTH_NAMES[month]} ${year}`

export function CommitsChart() {
  const width = MONTHLY_COMMITS.length * BAR_SLOT

  return (
    <div>
      <svg
        viewBox={`0 0 ${width} ${CHART_HEIGHT}`}
        preserveAspectRatio="none"
        role="img"
        aria-label="Bar chart of monthly commits to plotly.py from January 2016 to September 2018. Activity peaks in May 2016 at 88 commits in a month."
        className="block h-40 w-full border-b border-border"
      >
        {MONTHLY_COMMITS.map((entry, index) => {
          const height = (entry.count / MAX_COUNT) * CHART_HEIGHT
          return (
            <rect
              key={formatMonth(entry)}
              x={index * BAR_SLOT + (BAR_SLOT - BAR_WIDTH) / 2}
              y={CHART_HEIGHT - height}
              width={BAR_WIDTH}
              height={height}
              className="fill-blue-500 transition-colors hover:fill-blue-300"
            >
              <title>{`${entry.count} ${entry.count === 1 ? "commit" : "commits"} in ${formatMonth(entry)}`}</title>
            </rect>
          )
        })}
      </svg>
      <div
        aria-hidden
        className="relative mt-1 h-4 text-xs text-muted-foreground"
      >
        {MONTHLY_COMMITS.map((entry, index) =>
          entry.month === 0 ? (
            <span
              key={formatMonth(entry)}
              className="absolute whitespace-nowrap"
              style={{ left: `${(index / MONTHLY_COMMITS.length) * 100}%` }}
            >
              {formatMonth(entry)}
            </span>
          ) : null
        )}
      </div>
    </div>
  )
}
