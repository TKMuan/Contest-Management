import { useAreaHooks, useMembershipHooks } from '#/member/member_hook'
import type { AreaCreate } from '#/types/member'
import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { Check, ChevronLeft } from 'lucide-react'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const Route = createFileRoute('/_authenticated/area/create')({
  component: RouteComponent,
})

function RouteComponent() {

  const navigate = useNavigate()

  const mutateCreate = useAreaHooks.useCreate()

  const {
    register,
    handleSubmit,
    formState: {errors}
  } = useForm<AreaCreate>()

  const onSubmit: SubmitHandler<AreaCreate> = (values) => {
    mutateCreate.mutate(values, {
      onSuccess: (data) => {
        navigate({to: '/area/$areaID/profile', params: {areaID: data.name}})
      }
    })
  }

  return (

  <div className='max-w-[1240px] py-4 mx-auto text-4xl text-sky-900/70'>
    <div className='mx-2 sm:mx-8 bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-4 sm:px-8 '>
        <ChevronLeft className='mt-8 size-8' onClick={() => navigate({to: '/area'})}/>
        <div className='flex justify-between items-center mt-4 mb-12 '>
          <h1 className='text-3xl  font-semibold text-stone-800/60'>Create Area </h1>
        </div>
        <div className='flex flex-col justify-between text-lg sm:text-xl'>
          <div className='w-full max-w-[480px] font-medium'>
            <form
              onSubmit={handleSubmit(onSubmit)}
            >
              <h1 className=''>Area Name</h1>
              <input 
                {...register('area_name', {
                  required: "Area name cannot be empty"
                })}
                className='border w-full rounded-2xl px-4 py-2 text-sm' 
                type='string'/>
              {
                errors.area_name &&
                <h1 className='text-sm text-red-500 '>{errors.area_name.message}</h1>
              }

              <h1 className='mt-10'>Start Date</h1>
              <input 
                {...register('start', {
                  required: "Start Date is required"
                })}
                className='border w-full rounded-2xl px-4 py-2 text-sm' 
                type='date'/>
              {
                errors.start &&
                <h1 className='text-sm text-red-500 '>{errors.start.message}</h1>
              }

              <h1 className='mt-10'>End Date</h1>
              <input 
                {...register('end', {
                  required: 'End date is required'
                })}
                className='border w-full rounded-2xl px-4 py-2 text-sm' 
                type='date'
              />
              {
                errors.end &&
                <h1 className='text-sm text-red-500 '>{errors.end.message}</h1>
              }
              <button 
                type='submit'
                className='border rounded-lg px-2 py-1 mt-10'
              >
                Submit
              </button>
            </form>
          </div>
        </div>
      </div>
    </div> 
  </div>
  )
}
