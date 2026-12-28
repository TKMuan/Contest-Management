import { createFileRoute, Link, useNavigate } from '@tanstack/react-router'
import { Check, ChevronLeft, Pencil, Trash } from 'lucide-react'
import PFP from '#/assets/default_pfp.jpg'

export const Route = createFileRoute('/_authenticated/member/$memberID/edit')({
  component: RouteComponent,
  loader: async ({params}) => {
    return {
      member_id: params.memberID
    }
  }
})

function RouteComponent() {

  const { member_id } = Route.useLoaderData()

  const navigate = useNavigate()

  return (
  <div className='max-w-[1240px] py-4 mx-auto text-2xl text-sky-900/70'>
    <div className='mx-8 my-12 bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <div className='max-w-[980px] mx-auto px-8 '>
        <ChevronLeft className='mt-12' size={46} onClick={() => navigate({to: '/member/$memberID/profile', params: {memberID: member_id}})}/>
        <div className='flex justify-between items-center mb-12 mt-8'>
          <h1 className='text-4xl  font-semibold text-stone-800/60'>Edit profile </h1>
          <div className='flex justify-center'>
            <Check className='mr-8 text-green-400 size-12'/>
          </div>
        </div>
        <div className='flex flex-col lg:flex-row-reverse  justify-between'>
          <div className="mb-10">
            <h1 className='font-medium'>Profile Image</h1>
            <img src={PFP} alt={PFP} className='my-2 lg:mx-auto md:mx-2 border h-40 w-40 my-4'></img>
            <button className='mb-4 text-2xl border py-2 px-4 rounded-2xl lg:mx-10 md:mx-4'>Edit Image</button>
          </div>
          <div className='w-full max-w-[480px]'>
            <h1 className='font-medium'>Member Name</h1>
            <input className='border w-full rounded-2xl px-4 mt-2 mb-4 text-md ' type='string'/>
            <h1 className='font-medium'>Phone Number</h1>
            <input className='border w-full rounded-2xl px-4 mt-2 mb-4 text-md ' type='string'/>
            <h1 className='font-medium'>Membership</h1>
            <input className='border w-full rounded-2xl px-4 mt-2 mb-4 text-md' type='string'/>
            <h1 className='font-medium'>Area</h1>
            <input className='border w-full rounded-2xl px-4 mt-2 mb-4 text-md' type='string'/>
          </div>
        </div>
      </div>
    </div> 
  </div>
  )
}
