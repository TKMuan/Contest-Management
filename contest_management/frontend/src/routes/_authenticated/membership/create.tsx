import { useMembershipHooks } from '#/member/member_hook'
import type { MembershipCreate } from '#/types/member'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Check, ChevronLeft } from 'lucide-react'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const Route = createFileRoute('/_authenticated/membership/create')({
  component: RouteComponent,
})

function RouteComponent() {

  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: {
      errors
    }
  } = useForm<MembershipCreate>()

  const createMutate = useMembershipHooks.useCreate()

  const onSubmit: SubmitHandler<MembershipCreate> = (values) => {
    
    createMutate.mutate(values, 
      {
        onSuccess: (data) => navigate({
          to: '/membership/$membershipID/profile',
          params: {
            membershipID: data.name
          }
        })
      }
    )
  }

  return (

  <div className='max-w-[1240px] py-4 mx-auto text-4xl text-sky-900/70'>
    <div className='mx-2 sm:mx-8 bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-4 sm:px-8 '>
        <ChevronLeft className='mt-8 size-8' onClick={() => navigate({to: '/membership'})}/>
        <div className='flex justify-between items-center mt-4 mb-12 '>
          <h1 className='text-3xl  font-semibold text-stone-800/60'>Create Membership</h1>
        </div>
        <div className='flex flex-col justify-between text-lg sm:text-xl'>
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className='w-full max-w-[480px] font-medium mb-10 '>
              <h1 className=''>Membership Name</h1>
              <input 
                {...register(
                    'membership_name', 
                    {
                      required: 'Membership Name is required',
                    }
                  )
                } 
                className='border w-full rounded-2xl px-4 py-1 text-base font-normal' 
                type='string'
              />
              {
                errors.membership_name && <p className='text-sm text-red-500'>{errors.membership_name.message}</p>
              }
            </div>
            <button 
              type='submit'
              className='border rounded-xl px-2 py-1'
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </div> 
  </div>
  )
}
