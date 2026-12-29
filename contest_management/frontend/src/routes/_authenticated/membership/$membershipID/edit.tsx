import { useMembershipHooks } from '#/member/member_hook'
import { area_profile, membership_profile } from '#/mock_data/member'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Check, ChevronLeft, Pencil, Trash } from 'lucide-react'
import type { MembershipUpdate } from '#/types/member'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const Route = createFileRoute('/_authenticated/membership/$membershipID/edit')({
  component: RouteComponent,
  loader: async ({context, params}) => {
    const hookData = await context.queryClient.query(useMembershipHooks.useDetailOptions(params.membershipID))

    return { membership_id: params.membershipID, membership_details: hookData}
  }
})

function RouteComponent() {

  const { membership_id, membership_details } = Route.useLoaderData()

  const {
    register,
    handleSubmit,
    formState:  {
      dirtyFields
    }
  } = useForm<MembershipUpdate>({
    defaultValues: membership_details
  })
  const navigate = useNavigate()

  const updateMutation = useMembershipHooks.useUpdate()

  const onSubmit: SubmitHandler<MembershipUpdate> = (values) => {
    const updateData: MembershipUpdate = {name: membership_details.name};

    if (dirtyFields.membership_name) {
        updateData.membership_name = values.membership_name;
    }

    if (Object.keys(updateData).length === 0) {
        return;
    }

    updateMutation.mutate(values,
      {
        onSuccess: () => {
          navigate({
            to: '/membership/$membershipID/profile',
            params: {
              membershipID: membership_id
            }
          })
        }
      }
    )
  }
  if ( !!!membership_details) {
    return <div>Membership Not found</div>
  }
  return (
  <div className='max-w-[1240px] py-4 mx-auto text-4xl text-sky-900/70'>
    <div className='sm:mx-8  mx-2  bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-4 sm:px-8 '>
        <ChevronLeft className='mt-6 size-8' onClick={() => navigate({to: '/membership/$membershipID/profile', params:{membershipID: membership_id}})}/>
        <div className='flex justify-between mt-6 mb-8 items-center align-middle text-3xl'>
          <h1 className='sm:text-4xl font-semibold text-stone-800/60'>Edit Membership</h1>
        </div>
        <div className='flex flex-col text-xl justify-between'>
          <div className="mb-2">
          <div className='w-full max-w-[480px] mb-10 '>
            <form onSubmit={handleSubmit(onSubmit)}>
              <h1 className='font-medium'>Membership Name</h1>
              <input {...register('membership_name',
                {
                  required: "Membership name cannot be empty"
                }
              )} className='border w-full rounded-2xl px-4 py-1 text-lg'></input>
              <button
                type='submit'
                className='border rounded-xl px-2 py-1 mt-4'
              >
                  Submit
                </button>
            </form>
          </div>
          </div>
      </div>
    </div> 
  </div>
  </div>
  )
}
