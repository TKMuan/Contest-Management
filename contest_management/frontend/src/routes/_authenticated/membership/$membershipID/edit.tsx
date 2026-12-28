import { area_profile, membership_profile } from '#/mock_data/member'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Check, ChevronLeft, Pencil, Trash } from 'lucide-react'

export const Route = createFileRoute('/_authenticated/membership/$membershipID/edit')({
  component: RouteComponent,
  loader: async ({params}) => {
    const memDetails = membership_profile.filter((record) => record.name === params.membershipID)

    return { membership_id: params.membershipID, membership_details: memDetails}
  }
})

function RouteComponent() {

  const { membership_id, membership_details } = Route.useLoaderData()

  const navigate = useNavigate()

  if ( membership_details.length === 0 ) {
    return <div>Membership Not found</div>
  }
  return (
  <div className='max-w-[1240px] py-4 mx-auto text-4xl text-sky-900/70'>
    <div className='sm:mx-8  mx-2  bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-4 sm:px-8 '>
        <ChevronLeft className='mt-6 size-8' onClick={() => navigate({to: '/membership/$membershipID/profile', params:{membershipID: membership_id}})}/>
        <div className='flex justify-between mt-6 mb-8 items-center align-middle text-3xl'>
          <h1 className='sm:text-4xl font-semibold text-stone-800/60'>Membership profile </h1>
          <div className='flex justify-end align-middle'>
            <Check className='text-green-400 size-8 mr-4'/>
          </div>
        </div>
        <div className='flex flex-col text-xl justify-between'>
          <div className="mb-2">
          <div className='w-full max-w-[480px]'>
            <h1 className='font-medium'>Membership Name</h1>
            <input className='border w-full rounded-2xl px-4 py-2 mb-10 text-sm'></input>
          </div>
          </div>
      </div>
    </div> 
  </div>
  </div>
  )
}
