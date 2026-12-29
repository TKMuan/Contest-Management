import { useAreaHooks } from '#/member/member_hook'
import type { AreaUpdate } from '#/types/member'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Check, ChevronLeft, Pencil, Trash } from 'lucide-react'
import { useForm, type SubmitHandler } from 'react-hook-form'

export const Route = createFileRoute('/_authenticated/area/$areaID/edit')({
  component: RouteComponent,
  loader: async ({context, params}) => {

    const hookDetails = await context.queryClient.query(useAreaHooks.useDetailOptions(params.areaID))

    return {
      area_id: params.areaID,
      area_details: hookDetails
    }
  }
})

function RouteComponent() {

  const { area_id, area_details } = Route.useLoaderData()

  const mutateUpdate = useAreaHooks.useUpdate()

  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    formState: {
      dirtyFields,
      errors
    }
  } = useForm<AreaUpdate>({
    defaultValues: area_details
  })

  const onSubmit: SubmitHandler<AreaUpdate> = (values) => {
    const updateData: AreaUpdate = {name: area_details.name};

    if (dirtyFields.area_name) {
        updateData.area_name = values.area_name;
    }

    if (dirtyFields.start) {
        updateData.start = values.start;
    }

    if (dirtyFields.end) {
        updateData.end = values.end;
    }


    if (Object.keys(updateData).length === 0) {
        return;
    }

    mutateUpdate.mutate(updateData, {
      onSuccess: (data) => {
        navigate({
          to: '/area/$areaID/profile',
          params: {
            areaID: data.name
          }
        })
      }
    })

  }

  return (
  <div className='max-w-[1240px] py-4 mx-auto text-4xl text-sky-900/70'>
    <div className='mx-2 sm:mx-8 bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-4 sm:px-8 '>
        <Link to='/area/$areaID/profile' params={{areaID: area_id}}>
          <ChevronLeft className='mt-8 size-8'/>
        </Link>
        <div className='flex justify-between items-center mt-4 mb-12 '>
          <h1 className='text-3xl  font-semibold text-stone-800/60'>Edit Area </h1>
        </div>
        <div className='flex flex-col justify-between text-lg sm:text-xl'>

          <div className='w-full max-w-[480px] font-medium'>
            <form onSubmit={handleSubmit(onSubmit)}>
              <h1 className=''>Area Name</h1>
              <input 
                {...register('area_name', {
                  required: 'Area name cannot be blank'
                })}
                className='border w-full rounded-2xl px-4 py-2 mb-10 text-sm' 
                type='string'
              />

              <h1 className=''>Start Date</h1>
              <input 
                {...register('start', {
                  required: 'Start Date is required'
                })}
                className='border w-full rounded-2xl px-4 py-2 mb-10 text-sm' 
                type='string'
              />
              <h1 className=''>End Date</h1>
              <input 
                {...register('end', {
                  required: "End Date is required"
                })}
                className='border w-full rounded-2xl px-4 py-2  text-sm' 
                type='string'
              />
              <button
                type='submit'
                className='border mt-10 rounded-lg px-2 py-1'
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
