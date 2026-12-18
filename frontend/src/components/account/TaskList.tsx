import { Check } from 'lucide-react'
import type { ProfileTask } from '../../lib/accountStats'
import { ProfileProgress } from './ProfileProgress'

export function TaskList({ tasks }: { tasks: ProfileTask[] }) {
  return (
    <section className="bg-brand-light p-5">
      <ProfileProgress tasks={tasks} />
      <ul className="mt-4 flex flex-col gap-2.5 border-t border-[#693bd1] pt-4">
        {tasks.map((task) => (
          <li key={task.label} className={`flex items-center gap-3 text-[14px] ${task.done ? 'text-soft line-through' : ''}`}>
            <span
              aria-hidden="true"
              className={`flex size-5 shrink-0 items-center justify-center border ${
                task.done ? 'border-[#3ddcb3] bg-[#3ddcb3] text-surface' : 'border-white/60'
              }`}
            >
              {task.done && <Check size={14} strokeWidth={3} />}
            </span>
            {task.label}
            <span className="sr-only">{task.done ? '(done)' : '(to do)'}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
