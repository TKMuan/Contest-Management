import React, { useState } from 'react'
import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Check, ChevronLeft, Pencil, Trash } from 'lucide-react'
import type { MemberCreate } from '#/types/member'
import PFP from '#/assets/default_pfp.jpg'
import { useAreaHooks, useMemberHooks, useMembershipHooks} from '#/member/member_hook'

export const Route = createFileRoute('/_authenticated/member/create')({
  loader: async ({context}) => {
    const areasHook = await context.queryClient.query(useAreaHooks.useListOptions({
      fields: ['name', 'area_name'],
      offset: 0,
      limit:50
    }))

    const membershipHook = await context.queryClient.query(useMembershipHooks.useListOptions({
      fields: ['name', 'membership_name'],
      offset: 0,
      limit:50
    }))

    return {
      areas_list: areasHook,
      memberships_list: membershipHook
    }
  },
  component: RouteComponent,
})

function RouteComponent() {

  const navigate = useNavigate()

  const  {areas_list, memberships_list}  = Route.useLoaderData()

  const [formData, setFormData] = useState<MemberCreate>({
    member_name: "",
    phone: "",
    member_area: areas_list.data[0].name,
    member_membership: memberships_list.data[0].name
  })
  const mutateMember = useMemberHooks.useCreate()

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault()
    let senddata = {...formData}
    if (formData.phone) {
      senddata = {...senddata, phone: `+91 ${formData.phone}`}
    } 
    mutateMember.mutate(senddata, {
      onSuccess: (data) => {
          navigate({
            to: '/member/$memberID/profile',
            params: {memberID: data.name}
          })
      }
    }
    )
  }

  return (
  <div className='max-w-[1240px] py-4 mx-auto text-2xl text-sky-900/70'>
    <div className='mx-8 my-12 bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-8 '>
        <ChevronLeft className='mt-12' size={46} onClick={() => navigate({to: '/member'})}/>
        <div className='flex justify-between items-center mb-12 mt-8'>
          <h1 className='text-4xl  font-semibold text-stone-800/60'>Create Member</h1>
        </div>
        <div className='flex flex-col lg:flex-row-reverse  justify-between'>
          <div className="mb-10">
            <h1 className='font-medium'>Profile Image</h1>
            <img src={PFP} alt={PFP} className='my-2 lg:mx-auto md:mx-2 border h-40 w-40 my-4'></img>
            <button className='mb-4 text-2xl border py-2 px-4 rounded-2xl lg:mx-10 md:mx-4'>Edit Image</button>
          </div>
          <div className='w-full max-w-[480px]'>
            <form onSubmit={handleSubmit}>
              <h1 className='font-medium'>Member Name</h1>
              <input 
                className='border w-full rounded-2xl px-4 mt-2 mb-4 text-lg' 
                required
                type='string'
                onChange={(e) => setFormData((prev) => ({...prev, member_name: e.target.value}))}
                />
              <h1 className='font-medium'>Phone Number</h1>
              <input 
                className='border w-full rounded-2xl px-4 mt-2 mb-4 text-lg' 
                type='tel' 
                pattern='[6-9][0-9]{9}'
                value={formData.phone}
                onChange={(e) => setFormData((prev) => ({...prev, phone: `${e.target.value}`}))}
                />
              <h1 className='font-medium text-2xl my-2'>Membership</h1>
              <select 
                className='border w-full rounded-2xl px-2 py-1 mb-4 text-lg'
                required
                value={formData.member_membership}
                onChange={(e) => setFormData((prev) => ({...prev, member_membership: e.target.value}))}
              >
                { (memberships_list.data ?? []).map((value) => (
                  <option 
                    id={value.name} 
                    value={value.name}
                  >{value.membership_name}</option>
                ))}
              </select>
              <h1 className='font-medium text-2xl my-2'>Area</h1>
              <select 
                value={formData.member_area}
                required
                className='border w-full rounded-2xl px-2 py-1 mb-4 text-lg'
                onChange={(e) => setFormData((prev) => ({...prev, member_area: e.target.value}))}
              >
                { (areas_list.data ?? []).map((value) => (
                  <option id={value.name} value={value.name}>{value.area_name}</option>
                ))}
              </select>
              <button
                className='border border-blue-900/40 mx-auto py-1 mt-6 shadow-xl/20 hover:shadow-green-xl/20 rounded-xl px-2 text-lg'
                type="submit"
                disabled={mutateMember.isPending}
              >
                {mutateMember.isPending ? "Creating..." : "Create Member"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div> 
  </div>
  )
}
