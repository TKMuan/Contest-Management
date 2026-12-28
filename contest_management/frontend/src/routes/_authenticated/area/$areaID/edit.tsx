import { createFileRoute, Link } from '@tanstack/react-router'
import { Check, ChevronLeft, Pencil, Trash } from 'lucide-react'

export const Route = createFileRoute('/_authenticated/area/$areaID/edit')({
  component: RouteComponent,
  loader: async ({params}) => {
    return {
      area_id: params.areaID
    }
  }
})

function RouteComponent() {

  const { area_id } = Route.useLoaderData()

  return (
  <div className='max-w-[1240px] py-4 mx-auto text-4xl text-sky-900/70'>
    <div className='mx-2 sm:mx-8 bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-4 sm:px-8 '>
        <Link to='/area/$areaID/profile' params={{areaID: area_id}}>
          <ChevronLeft className='mt-8 size-8'/>
        </Link>
        <div className='flex justify-between items-center mt-4 mb-12 '>
          <h1 className='text-3xl  font-semibold text-stone-800/60'>Edit Area </h1>
          <div className='flex justify-center'>
            <Check className='mr-2 text-green-400 size-8'/>
          </div>
        </div>
        <div className='flex flex-col justify-between text-lg sm:text-xl'>
          <div className='w-full max-w-[480px] font-medium'>
            <h1 className=''>Area Name</h1>
            <input className='border w-full rounded-2xl px-4 py-2 mb-10 text-sm ' type='string'/>
            <h1 className=''>Start Date</h1>
            <input className='border w-full rounded-2xl px-4 py-2 mb-10 text-sm ' type='string'/>
            <h1 className=''>End Date</h1>
            <input className='border w-full rounded-2xl px-4 py-2 mb-10 text-sm' type='string'/>
          </div>
        </div>
      </div>
    </div> 
  </div>
  )
}
