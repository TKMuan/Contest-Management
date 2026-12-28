import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { area_profile } from '#/mock_data/member'
import { useState } from 'react'
import {
    Search, Plus, Trash,
    Ellipsis,
    Menu,
    Eye,
    Pencil,
    X
} from 'lucide-react'
import { useAreasOptions } from '#/member/member_hook'
export const Route = createFileRoute('/_authenticated/area/')({
  component: RouteComponent,
  loader: async ({context}) => {

    const  hookDetails = await context.queryClient.query(useAreasOptions({}))
    return {
        areas: hookDetails
    }
  }
})

function RouteComponent() {

  const { areas } = Route.useLoaderData()
  const navigate = useNavigate()

  return (
  <div className="max-w-[1240px] mx-auto">
    <div className='mx-auto'>
    <div className='flex justify-start pl-4 align-middle font-semibold text-stone-800/80 text-lg'>
      <div className="px-4 py-2 rounded-3xl mx-2 shadow-2xl border  text-green-500/70 border-sky-900/30  hover:bg-green-200/70 justify-items-center items-center">
        <div className='flex justify-between items-center'>
          <h1 onClick={() => navigate({to: '/area/create'})}>
            Area
          </h1>
          <Plus className='size-6'/>
        </div> 
      </div>
      <div className="px-4 py-2 rounded-3xl mx-2 shadow-2xl border  text-green-500/70 border-sky-900/30  hover:bg-green-200/70 justify-items-center items-center">
        <div className='flex justify-between items-center'>
          <h1 onClick={() => navigate({to: '/member'})}>
            Members
          </h1>
        </div> 
      </div>
      {/* <div className="px-4 py-2 rounded-3xl mx-2 shadow-2xl border  text-red-500/70 border-sky-900/30  hover:bg-green-200/70 justify-items-center items-center">
        <div className='flex justify-between items-center'>
          <h1>
            Remove Area
          </h1>
          <Trash className='size-6'/>
        </div> 
      </div> */}
    </div>
      <h1 className='mx-6 my-4 font-bold text-2xl text-sky-800/70'>Search Area</h1>
      <div className='flex items-center rounded-4xl border mx-6'>
        <input className='rounded-l-4xl py-2 px-6 w-full'>
        </input>
        <div className='mr-4 ml-2'>
          <Search className='' />
        </div>
      </div>
    </div>
    <div className='shadow-lg m-2 h-screen rounded-8xl'>

    {/*table*/}
    <div className='border-b border-slate-400/50 rounded-4xl pt-4 px-2 pb-4 shadow-2xl/45'>
      <div className='grid grid-cols-[20px_minmax(0,1fr)_100px_100px] mx-1 text-md mb-2 border-b border-stone-300'>
        <p className='px-1 '>#</p>
        <p className='px-2 '>Name</p>
        <p className='px-1 '>Start</p>
        <p className='px-2 '>Options </p>
      </div>
      <div>
        {
          areas.data.map((value, index) => (
            <div className='grid grid-cols-[20px_minmax(0,1fr)_100px_100px] mx-1 text-sm mb-2'>
              <p className='px-1 '>{index + 1}.</p>
              <p className='px-2 truncate'>{value.area_name}</p>
              <p className='px-1 truncate'>{value.start}</p>
              <div className='px-2  font-medium flex justify-center'>
                <Eye className='size-6 mr-2' onClick={() => navigate({to: '/area/$areaID/profile', params:{areaID: value.name}})}/>
                <Pencil className='size-6 mr-2' onClick={() => navigate({to: '/area/$areaID/edit', params:{areaID: value.name}})}/>
                <Trash className='size-6'/>
              </div>
            </div>
          ))
        }

      </div>
    </div>

    </div>

  </div>
  )
}

const OptionsDropdown = () => {

  const [open, setOpen] = useState(false)

  return (
    <div className=''>
      {
        !open ? 
        <Ellipsis className='size-6' strokeWidth={1} onClick={() => setOpen(true)}/>
        :
        <div >
          <X onClick={() => setOpen(false)}/>
          <div className='absolute right-0 top-full mt-2 border bg-stone-400 w-40'>
            <h1>View</h1>
            <h1>Edit</h1>
            <h1>Delete</h1>
          </div>
        </div>

      }
    </div>
  )
}