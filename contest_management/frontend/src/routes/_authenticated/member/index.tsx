import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Loader, Search } from 'lucide-react'
import { useState } from 'react'
import { member_index } from '#/mock_data/member'
import { Plus, Trash, Pencil, Eye} from 'lucide-react'
import { useMemberHooks } from '#/member/member_hook'
import ConfirmDialog from '#/components/confirm_dialogue'
import type { MemberType } from '#/types/member'

interface memberFilterProp {
  name: string,
  member_name: string,
  area_id: string,
  membership_id: string
}

export const Route = createFileRoute('/_authenticated/member/')({

  component: RouteComponent,
  loader: async ({context}) => {

    const hookData = await context.queryClient.query(useMemberHooks.useListOptions({}))
    return {
      members: hookData.data,
      limit: hookData.limit,
      offset: hookData.offset,
      nextPage: hookData.nextPage ?? 0
    }
  }
})


function RouteComponent() {

  const [filters, setFilters] = useState<memberFilterProp>({} as memberFilterProp)

  const { members } = Route.useLoaderData();

  const [ openConfirm, setOpenConfirm] = useState<boolean>(false)

  const mutateDelete = useMemberHooks.useDelete()

  const [selectedMemmber, setSelectedMember] = useState<MemberType>() 

  const navigate = useNavigate()

  return <div className="max-w-[1240px] mx-auto">
    <div className='mx-auto'>
    <div className='flex justify-center align-middle font-semibold text-stone-800/80'>
    </div>
      <div className='flex justify-start pl-4 align-middle font-semibold text-stone-800/80 text-lg'>
        <div className="px-4 py-2 rounded-3xl mx-2 shadow-2xl border  text-green-500/70 border-sky-900/30  hover:bg-green-200/70 justify-items-center items-center">
          <div className='flex justify-between items-center'>
            <h1 onClick={() => navigate({to: '/member/create'})}>
              Member
            </h1>
            <Plus className='size-6'/>
          </div> 
        </div>
        <div className="px-4 py-2 rounded-3xl mx-2 shadow-2xl border  text-green-500/70 border-sky-900/30  hover:bg-green-200/70 justify-items-center items-center">
            <h1 onClick={() => navigate({to: '/membership'})}>
              Membership
            </h1>
        </div>
        <div className="px-4 py-2 rounded-3xl mx-2 shadow-2xl border  text-green-500/70 border-sky-900/30  hover:bg-green-200/70 justify-items-center items-center">
            <h1 onClick={() => navigate({to: '/area'})}>
              Areas
            </h1>
        </div>
        {/* 
        <div className="px-4 py-2 rounded-3xl mx-2 shadow-2xl border  text-red-500/70 border-sky-900/30  hover:bg-green-200/70 justify-items-center items-center">
          <div className='flex justify-between items-center'>
            <h1>
              Remove Area
            </h1>
            <Trash className='size-6'/>
          </div> 
        </div> */}
      </div>
      <h1 className='mx-6 my-4 font-bold text-2xl text-sky-800/70'>Search Member</h1>
      <div className='flex items-center rounded-4xl border mx-6'>
        <input className='rounded-l-4xl py-2 px-6 w-full'>
        </input>
        <div className='mr-4 ml-2'>
          <Search className='' />
        </div>
      </div>
    </div>
    <div className='shadow-lg m-4 h-screen rounded-8xl'>
    {/*table*/}
    <div className='border-b border-slate-400/50 rounded-4xl pt-4 px-2 pb-4 shadow-2xl/45'>
      <div className='grid grid-cols-[20px_minmax(0,1fr)_100px_0px_80px] sm:grid-cols-[20px_minmax(0,1fr)_200px_200px_100px] mx-1 text-md mb-2 border-b border-stone-300'>
        <p className='px-1 '>#</p>
        <p className='px-2 '>Name</p>
        <p className='px-2 '>Area</p>
        <p className='hidden sm:flex px-2 '>Membership</p>
        <p className='px-2 '>Options </p>
      </div>
      <div>
        {
          members.map((value, index) => (
            <div id={value.name} className='grid grid-cols-[20px_minmax(0,1fr)_100px_0px_80px] sm:grid-cols-[20px_minmax(0,1fr)_200px_200px_100px] mx-1 text-sm mb-2'>
              <p className='px-1 '>{index + 1}.</p>
              <p className='px-2 truncate'>{value.member_name}</p>
              <p className='px-2 truncate'>{value.area_name}</p>
              <p className='hidden sm:flex px-2 truncate'>{value.membership_name}</p>
              <div className='min-w-[80px]  px-2 flex font-medium justify-center'>
                <Eye className='size-6 mr-2' onClick={() => navigate({to: '/member/$memberID/profile', params:{memberID: value.name}})}/>
                <Pencil className='size-6 hidden sm:flex mr-2' onClick={() => navigate({to: '/member/$memberID/edit', params:{memberID: value.name}})}/>
                <Trash 
                  className='size-6'
                  onClick={() => {
                    setSelectedMember(value)
                    setOpenConfirm(true)
                  }}
                />
              </div>
            </div>
          ))
        }
      </div>
    </div>
    <ConfirmDialog 
      isOpen={openConfirm}
      title="Delete User"
      message={`Are you sure you want to delete user: ${selectedMemmber?.member_name}`}
      onCancel={() => setOpenConfirm(false)}
      onConfirm={() => {
        mutateDelete.mutate(selectedMemmber?.name || "", {onSuccess: () => navigate({to: '/member'})})
        setOpenConfirm(false)
      }}
    />

    </div>
  </div>
}
