import React, {useEffect, useState} from "react";
import {Menu, X} from "lucide-react"
import { useAuth } from '#/auth/auth.hooks'
import { Link, redirect, useNavigate } from "@tanstack/react-router";

export const Navbar = () => {
    const [nav, setNav] = useState<boolean>(true)

    const { user, logout } = useAuth()

    const navigate = useNavigate()

    useEffect(() => {
        console.log('navbar user',  user)
    }, [user])

    const handleLogout = () => {
        logout()
        navigate({
            to: '/info'
        })
    }

    const handleNav = () => {
        setNav(!nav)
    }

    return ( 
    <div className="flex justify-between items-center max-w-[1240px] mx-auto pb-12">
        <h1 className="w-full text-3xl font-bold text-sky-700/70 p-4">Contest Management</h1>
        <ul className="hidden md:flex">
            <li className='p-4'><Link to="/home">Home</Link></li>
            <li className='p-4'>Contest</li>
            <li className='p-4'><Link to='/member'>Members</Link></li>
            <li className='p-4'><Link to='/info'>About</Link></li>
            {
                user ? 
                <li 
                    className="p-4" 
                    onClick={handleLogout}
                >
                    {user.full_name}
                </li> : 
                <li 
                    className="p-4" 
                    ><Link to='/auth' search={{redirect: '/home'}}>Login</Link></li>            
            }
        </ul>
        <div className="p-2 block md:hidden" onClick={handleNav}>
            {
                !nav ? <X/> : <Menu size={20}/>
            }
        </div>
        <div className={ !nav ? "fixed top-0 left-0 w-[60%] h-full border-r bg-stone-100" : "fixed left-[-100%]"}>
            <h1 className="w-full text-3xl font-bold text-sky-700/70 p-4">Contest Management</h1>
            <ul className="p-4 uppercase">
                <li className='p-4 border-b border-stone-300'>Home</li>
                <li className='p-4 border-b border-stone-300'>Contest</li>
                <li className='p-4 border-b border-stone-300'>Members</li>
                <li className='p-4 border-b'>About</li>
                {
                    user ? <li className="p-4" onClick={handleLogout}>{user.full_name}</li> : <li className="p-4 " ><button onClick={() => redirect({to: '/auth', search:{redirect: location.href}})}>Login</button></li>
                }
            </ul>
        </div>
    </div>
    )
}