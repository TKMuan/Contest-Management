import { createFileRoute, Link, useNavigate} from '@tanstack/react-router'
import { ChevronLeft, Pencil, Trash } from 'lucide-react'
import PFP from '#/assets/default_pfp.jpg'
import { member_profile } from '#/mock_data/member'
import { useMemberOptions } from '#/member/member_hook'

export const Route = createFileRoute('/_authenticated/member/$memberID/profile')({
  component: RouteComponent,
  loader: async ({context, params}) => {

    
    // const memberDetails = member_profile.filter((record) => record.name == params.memberID)
    const hookData = await context.queryClient.query(useMemberOptions(params.memberID))

    return {
      member_id: params.memberID,
      member_details: hookData
    }
  }
})


function RouteComponent() {

  const { member_id, member_details} = Route.useLoaderData()

  const navigate = useNavigate()

  if (!!!member_details) {
    return <div>User Not found</div>
  }
  return (
  <div className='max-w-[1240px] py-4 mx-auto text-2xl text-sky-900/70'>
    <div className='mx-2 my-12 bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-8 '>
        <ChevronLeft className='mt-12 size-10' onClick={() => navigate({to: '/member'})}/>
        <div className='mt-8 mb-16 flex justify-between align-middle items-center'>
          <h1 className='text-4xl  font-semibold text-stone-800/60'> User profile </h1>
          <div className='flex justify-center align-middle'>
            <Pencil className='mr-8 size-7' onClick={() => navigate({to: '/member/$memberID/edit', params: {memberID: member_id}})}/>
            <Trash className='text-red-500 size-7'/>
          </div>
        </div>
        <div className='flex flex-col sm:flex-row-reverse justify-between'>
          <div className="mb-2">
            <h1 className='font-medium'>Profile Image</h1>
            <img src={PFP} alt={PFP} className='mx-1 sm:mx-auto border h-40 w-40 my-4'></img>
          </div>
          <div className='w-full max-w-[480px]'>
            <h1 className='font-medium'>Member Name</h1>
            <p className='text-lg mb-2'>{member_details.member_name}</p>
            <h1 className='font-medium'>Phone Number</h1>
            <p className='text-lg mb-2'>{member_details.phoneno ?? "NA"}</p>
            <h1 className='font-medium'>Current Membership</h1>
            <p className='text-lg mb-2'>{member_details.membership_name}</p>
            <h1 className='font-medium'>Current Area</h1>
            <p className='text-lg mb-2'>{member_details.area_name}</p>
          </div>
          </div>

        <h1 className='mt-8 font-medium'>Area History</h1>

        {/*table*/}
        <div className='pt-4 pb-4 '>
          <div className='grid grid-cols-[40px_minmax(0,1fr)_100px] mx-1 font-medium text-2xl mb-2 border-b border-stone-300'>
            <p className='px-1 '>#</p>
            <p className='px-2 '>Area</p>
            <p className='px-2 '>Date </p>
          </div>
          <div>
            {
              (member_details.area_history ?? []).map((value, index) => (
                <div id={`${value.area_id}${index}`} className='grid grid-cols-[40px_minmax(0,1fr)_100px] mx-1 text-sm mb-2'>
                  <p className='px-1 '>{index + 1}.</p>
                  <p className='px-2 truncate'>{value.area_name}</p>
                  <p className='px-2 truncate'>{value.date}</p>
                </div>
              ))
            }
          </div>
        </div>

        <h1 className='mt-8 font-medium'>Membership History</h1>
        {/*table*/}
        <div className='pt-4 pb-4 '>
          <div className='grid grid-cols-[40px_minmax(0,1fr)_100px] mx-1 font-medium text-2xl mb-2 border-b border-stone-300'>
            <p className='px-1 '>#</p>
            <p className='px-2 '>Membership</p>
            <p className='px-2 '>Date </p>
          </div>
          <div>
            {
              (member_details.membership_history ?? []).map((value, index) => (
                <div id={`${value.membership_id}${index}`} className='grid grid-cols-[40px_minmax(0,1fr)_100px] mx-1 text-sm mb-2'>
                  <p className='px-1 '>{index + 1}.</p>
                  <p className='px-2 truncate'>{value.membership_name}</p>
                  <p className='px-2 truncate'>{value.date}</p>
                </div>
              ))
            }
          </div>
        </div>
      </div>
    </div> 
  </div>
  )
}