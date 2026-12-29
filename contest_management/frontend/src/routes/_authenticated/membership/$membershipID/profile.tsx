import ConfirmDialog from '#/components/confirm_dialogue'
import { useMembershipHooks} from '#/member/member_hook'
import { area_profile, membership_profile } from '#/mock_data/member'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { ChevronLeft, Pencil, Trash } from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/_authenticated/membership/$membershipID/profile')({
  component: RouteComponent,
  loader: async ({context, params}) => {

    const hookDetails = await context.queryClient.query(useMembershipHooks.useDetailOptions(params.membershipID))

    // const memDetails = membership_profile.filter((record) => record.name === params.membershipID)

    return { membership_id: params.membershipID, membership_details: hookDetails}
  }
})

function RouteComponent() {

  const { membership_id, membership_details } = Route.useLoaderData()

  const deleteMutate = useMembershipHooks.useDelete()

  const [openConfirm, setOpenConfirm] = useState<boolean>(false)

  const navigate = useNavigate()

  const handleDelete = () => {
    deleteMutate.mutate(membership_id, 
      {
        onSuccess: () => navigate({to: '/membership'})
      }
    )
    setOpenConfirm(false)
  }

  if  (!!!membership_details) {
    return <div>Member Not found</div>
  }

  return (
  <div className='max-w-[1240px] py-4 mx-auto text-4xl text-sky-900/70'>
    <div className='sm:mx-8  mx-2  bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-4 sm:px-8 '>
        <ChevronLeft className='mt-6 size-8' onClick={() => navigate({to: '/membership' })}/>
        <div className='flex justify-between mt-6 mb-8 items-center align-middle text-3xl'>
          <h1 className='sm:text-4xl font-semibold text-stone-800/60'>Membership profile </h1>
          <div className='flex justify-end align-middle'>
            <Link 
              to='/membership/$membershipID/edit' 
              params={{membershipID: membership_id}} 
                >
              <Pencil className='mr-4 size-6 sm:size-8'/>
            </Link>
            <Trash 
              className='text-red-500 size-6 sm:size-8' 
              onClick={() => setOpenConfirm(true)}
            />
          </div>
          <ConfirmDialog
            title= 'Delete Membership Record'
            message={`Are you sure you want to delete record: ${membership_details.membership_name}`}
            isOpen={openConfirm}
            onCancel={ () => setOpenConfirm(false)}
            onConfirm={handleDelete}
          />
        </div>
        <div className='flex flex-col text-xl justify-between'>
          <div className="mb-2">
          <div className='w-full max-w-[480px]'>
            <h1 className='font-medium'>Membership Name</h1>
            <p className='text-lg mb-4'>{membership_details.membership_name}</p>
          </div>
          </div>
      </div>
    </div> 
  </div>
  </div>
  )
}
