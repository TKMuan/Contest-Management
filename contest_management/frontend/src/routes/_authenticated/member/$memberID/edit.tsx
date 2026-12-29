import { createFileRoute, useNavigate } from '@tanstack/react-router'
import { ChevronLeft } from 'lucide-react'
import PFP from '#/assets/default_pfp.jpg'
import { useAreaHooks, useMemberHooks, useMembershipHooks} from '#/member/member_hook'
import { useForm, type SubmitHandler } from 'react-hook-form'
import type { MemberUpdate } from '#/types/member'

export const Route = createFileRoute('/_authenticated/member/$memberID/edit')({
  component: RouteComponent,
  loader: async ({context, params}) => {
    const memberHookData = await context.queryClient.query(useMemberHooks.useDetailOptions(params.memberID))
    const areaHookList = await context.queryClient.query(useAreaHooks.useListOptions({
      fields: ['name', 'area_name'],
      limit: 50
    }))
    const membershipHookList = await context.queryClient.query(useMembershipHooks.useListOptions({
      fields: ['name', 'membership_name'],
      limit: 50
    }))
    return {
      member_id: params.memberID,
      member_details: memberHookData,
      area_list: areaHookList,
      membership_list: membershipHookList
    }
  }
})
function RouteComponent() {

  const { member_id, member_details, area_list, membership_list} = Route.useLoaderData()

  const {
    register,
    handleSubmit,
    formState: {dirtyFields}
  } = useForm<MemberUpdate>({
    defaultValues: member_details
  })

  const navigate = useNavigate()

  const updateHook = useMemberHooks.useUpdate()


  const onSubmit: SubmitHandler<MemberUpdate> = (values) => {
    const updateData: MemberUpdate = {name: member_details.name};

    if (dirtyFields.member_name) {
        updateData.member_name = values.member_name;
    }

    if (dirtyFields.phone) {
        updateData.phone = values.phone;
    }

    if (dirtyFields.member_area) {
        updateData.member_area = values.member_area;
    }

    if (dirtyFields.member_membership) {
        updateData.member_membership = values.member_membership;
    }

    if (Object.keys(updateData).length === 0) {
        return;
    }


    updateHook.mutate(
      updateData,
      {
        onSuccess: () => {
          navigate({to: '/member/$memberID/profile', params: {memberID: member_details.name}})
        }
      }
    )
  }


  return (
  <div className='max-w-[1240px] py-4 mx-auto text-2xl text-sky-900/70'>
    <div className='mx-8 my-12 bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-8 '>
        <ChevronLeft className='mt-12' size={46} onClick={() => navigate({to: '/member/$memberID/profile', params: {memberID: member_id}})}/>
        <div className='flex justify-between items-center mb-12 mt-8'>
          <h1 className='text-4xl  font-semibold text-stone-800/60'>Edit profile </h1>
        </div>
        <div className='flex flex-col lg:flex-row-reverse  justify-between'>
          <div className="mb-10">
            <h1 className='font-medium'>Profile Image</h1>
            <img src={PFP} alt={PFP} className='lg:mx-auto md:mx-2 border h-40 w-40 my-4'></img>
            <button className='mb-4 text-lg border py-2 px-4 rounded-2xl lg:mx-10 md:mx-4'>Edit Image</button>
          </div>
          <div className='w-full max-w-[480px]'>
            <form onSubmit={handleSubmit(onSubmit)}>

              <h1 className='font-medium'>Member Name</h1>
              <input {...register("member_name")} className='border w-full rounded-2xl px-4 mt-2 mb-4 text-lg ' type='string'/>

              <h1 className='font-medium'>Phone Number</h1>
              <input {...register("phone")} className='border w-full rounded-2xl px-4 mt-2 mb-4 text-lg ' type='string'/>

              <h1 className='font-medium text-2xl my-2'>Membership</h1>
              <select 
                className='border w-full rounded-2xl px-2 py-1 mb-4 text-lg'
                {...register('member_membership')}
              >
                { (membership_list.data ?? []).map((value) => (
                  <option 
                    id={value.name} 
                    value={value.name}
                  >{value.membership_name}</option>
                ))}
              </select>
              
              <h1 className='font-medium text-2xl my-2'>Area</h1>
              <select 
                {...register('member_area')}
                className='border w-full rounded-2xl px-2 py-1 mb-4 text-lg'
              >
                { (area_list.data ?? []).map((value) => (
                  <option id={value.name} value={value.name}>{value.area_name}</option>
                ))}
              </select>

              <button
                type='submit'
                className='border rounded-lg py-1 px-2'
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
