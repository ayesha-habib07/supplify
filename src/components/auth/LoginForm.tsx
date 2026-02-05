'use client'

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { login } from '../../redux/authSlice'
import type { AppDispatch, RootState } from '../../redux/store'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'

import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";

const LoginForm = () => {
    const dispatch = useDispatch<AppDispatch>()
    const { loading, error } = useSelector((state: RootState) => state.auth)

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        dispatch(login({ email, password }))
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <h1 className="text-2xl font-bold">Login</h1>
            <div className="relative">
                <Label>Email</Label>
                <Input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
            </div>

            <div className="relative">
                <Label>Password</Label>
                <Input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <span
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                >
                    {showPassword ? <FaEye /> : <FaEyeSlash />}
                </span>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}
            <button
                disabled={loading}
                className="w-full py-3 rounded-lg bg-blue-500 text-white disabled:opacity-50"
            >
                {loading ? 'Logging in...' : 'Login'}
            </button>

            <p className="text-sm text-center">
                Don’t have an account?{' '}
                <Link href="/signup" className="text-brand-500">
                    Sign up
                </Link>
            </p>
        </form>
    )
}

export default LoginForm
