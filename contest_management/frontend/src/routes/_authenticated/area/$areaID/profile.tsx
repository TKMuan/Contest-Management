import ConfirmDialog from '#/components/confirm_dialogue'
import { useAreaHooks } from '#/member/member_hook'
import { area_profile } from '#/mock_data/member'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { ChevronLeft, Pencil, Trash } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/_authenticated/area/$areaID/profile')({
  component: RouteComponent,
  loader: async ({context, params}) => {

    // const area_details = area_profile.filter((record) => record.name === params.areaID)
    const area_details = await context.queryClient.query(useAreaHooks.useDetailOptions(params.areaID))
    console.log('hook: ', area_details)
    return { area_id: params.areaID, area_details: area_details }
  }
})

function RouteComponent() {

  const { area_id, area_details } = Route.useLoaderData()

  const mutateDelete = useAreaHooks.useDelete()

  const [confirmDelte, setConfirmDelete] = useState<boolean>(false)

  const navigate = useNavigate()

  const handleDelete = () => {

    mutateDelete.mutate(area_id, 
      {
        onSuccess: () => {
          navigate({
            to: '/area'
          })
        }
      }
    )
    setConfirmDelete(false)
  }

  if ( !!!area_details) {
    return <div>Area Not found</div>
  }
  return (
  <div className='max-w-[1240px] py-4 mx-auto text-4xl text-sky-900/70'>
    <div className='sm:mx-8  mx-2  bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-4 sm:px-8 '>
        <ChevronLeft className='mt-6 size-8' onClick={() => navigate({to: '/area' })}/>
        <div className='flex justify-between mt-6 mb-8 items-center align-middle text-3xl'>
          <h1 className='sm:text-4xl font-semibold text-stone-800/60'>Area profile </h1>
          <div className='flex justify-end align-middle'>
            <Link 
              to='/area/$areaID/edit' 
              params={{areaID: area_id}} 
                >
              <Pencil className='mr-4 size-6 sm:size-8'/>
            </Link>
            <Trash 
              className='text-red-500 size-6 sm:size-8' 
              onClick={() => setConfirmDelete(true)}
            />
            <ConfirmDialog 
              isOpen={confirmDelte}
              title='Delete Area Record'
              message={`Are you sure you want to delete record: ${area_details.area_name}`}
              onCancel={() => setConfirmDelete(false)}
              onConfirm={handleDelete}
            />
          </div>
        </div>
        <div className='flex flex-col text-xl justify-between'>
          <div className="mb-2">
          <div className='w-full max-w-[480px]'>
            <h1 className='font-medium'>Area Name</h1>
            <p className='text-lg mb-4'>{area_details.area_name}</p>
            <h1 className='font-medium'>Start Date</h1>
            <p className='text-lg mb-4'>{area_details.start}</p>
            <h1 className='font-medium'>End Date</h1>
            <p className='text-lg mb-4'>{area_details.end || 'None'}</p>
          </div>
          </div>
      </div>
    </div> 
  </div>
  </div>
  )
}
