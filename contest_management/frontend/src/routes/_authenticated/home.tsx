import { ActiveContest } from '#/components/active_contest'
import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/_authenticated/home')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
  <div className='w-full bg-sky-100 py-4 px-4 flex flex-col'>
    <h1 className='text-2xl w-full py-2 border-b border-stone-400/60 text-teal-600/70'>User Dashboard</h1>
    <div className='max-w-[1240px] w-full h-screen rounded-b-3xl bg-white p-4'>
      <div className='flex'>
        <ul className='flex'>
          <li className='border-b rounded-l-2xl sm:2xl md:text-3xl  border-cyan-500/10 text-stone-700/60 px-3 py-4'>
              Member Management
          </li>
          <li className='border-b  border-cyan-500/10 text-stone-700/60 bg-cyan-200 px-3 py-4'>
              Membership Management
          </li>
          <li className='border-b  border-cyan-500/10 text-stone-700/60 bg-cyan-200 px-3 py-4'>
              Contest Management
          </li>
          <li className='border-b  border-cyan-500/10 text-stone-700/60 bg-cyan-200 px-3 py-4'>
              Event Management
          </li>
          <li className='border-b rounded-r-2xl border-cyan-500/10 text-stone-700/60 bg-cyan-200 px-3 py-4'>
              Result Management
          </li>
        </ul>
      </div>
    </div>

  </div>
  )
}
