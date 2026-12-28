import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import type { loginCredentials } from '#/auth/auth.types'
import { useState } from 'react'
import { useAuth } from '#/auth/auth.hooks'

export const Route = createFileRoute('/auth/')({
  validateSearch: (search: Record<string, unknown>) => ({
    redirect: typeof search.redirect === "string"
      ? search.redirect
      : undefined,
  }),
  component: RouteComponent,
})

function RouteComponent() {

  const [credentials, setCredentials] = useState<loginCredentials>({user: '', password:''})

  const { login } = useAuth()
  const  navigate  = useNavigate()

  const search = Route.useSearch()

  const handleSubmit = async () => {
    console.log(credentials)

    try {
      await login(credentials);
      navigate({
        to: search.redirect
      })
      
    } catch {
      alert("Invalid User/Password")
    }
    setCredentials({
      user: '',
      password: ''
    })
  }

  return (
  <div className='max-w-[1240px] py-4 mx-auto text-4xl text-sky-900/70'>
    <div className='mx-auto my-12 max-w-[560px] bg-white shadow-lg border border-stone-900/30 rounded-xl pb-18'>
      <h1 className='mt-12 ml-6'>Login</h1>

      <div className='w-full mx-6 my-8 text-xl'>
        <h1 className='text-emerald-700'>User</h1>
        <input 
          className='border my-4 p-2 border-stone-900/40'
          type='text'
          value={credentials.user}
          onChange={(e) => setCredentials((prev) => ({...prev, user: e.target.value}))}
          />
        <h1 className='text-emerald-700'>Password</h1>
        <input 
          className='border my-4 p-2 border-stone-900/40'
          type='password'
          value={credentials.password}
          onChange={(e) => setCredentials((prev) => ({...prev, password: e.target.value}))}

          />
      </div>
      
      <div className="flex justify-center">
        <button 
        className="px-4 py-2 text-2xl mx-5 text-emerald-800 border"
        onClick={handleSubmit}
        >Login</button>
      </div>
    </div>
  </div>
  )
}
