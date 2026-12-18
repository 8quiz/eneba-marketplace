import type { ProfileTask } from '../../lib/accountStats'

export function ProfileProgress({ tasks }: { tasks: ProfileTask[] | null }) {
  const done = tasks?.filter((task) => task.done).length ?? 0
  const total = tasks?.length ?? 0
  const percent = total ? Math.round((done / total) * 100) : 0

  return (
    <div>
      <p className="text-[14px] font-extrabold">Complete your profile ({percent}%)</p>
      <div
        role="progressbar"
        aria-label="Profile completion"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        className="mt-3 h-2 bg-[#825cd9]"
      >
        <div className="h-full bg-yellow transition-[width] duration-500" style={{ width: `${percent}%` }} />
      </div>
      <p className="mt-2.5 text-[14px] text-soft">{tasks ? `${done} of ${total} tasks completed` : 'Loading…'}</p>
    </div>
  )
}
