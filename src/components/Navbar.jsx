import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { logout } from '../app/features/authSlice'
import api from '../../configs/api'
import toast from 'react-hot-toast'

const Navbar = () => {
    const {user} = useSelector(state=> state.auth)
    const navigate= useNavigate()
    const dispatch = useDispatch()

    async function handleLogout(){
        navigate('/')
        const res = await api.post('/api/users/logout')
        dispatch(logout())
        toast.success(res.data.message)
    }

    return (
        <nav className="w-full shadow-sm md:px-20 py-4 flex items-center justify-between bg-[#FAFAFA]">

            {/* Left - Logo */}
            <Link to="/" className="flex items-center gap-2 cursor-pointer">
              <div className="w-8 h-8 bg-[#E60067] rounded-md flex flex-col gap-1 justify-center items-start px-2">
                <div className="w-4 h-0.5 bg-white rounded-full"></div>
                <div className="w-3 h-0.5 bg-white rounded-full"></div>
                <div className="w-2 h-0.5 bg-white rounded-full"></div>
              </div>
              <span className="text-xl font-sans font-bold text-[#111111] tracking-tight">Resumind</span>
            </Link>

            {/* Right - User + Logout */}
            <div className="flex items-center gap-4">
                <span className="text-sm font-medium">
                    Hi, {user.name}
                </span>

                <button onClick={handleLogout}
                    className="px-6 py-2 text-md font-semibold text-white cursor-pointer rounded-full bg-[#E60067] transition"
                >
                    Logout
                </button>
            </div>
        </nav>
    )
}

export default Navbar