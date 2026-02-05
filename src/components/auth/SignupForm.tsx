'use client'
import { useState } from "react"
import Link from "next/link"
import { useDispatch, useSelector } from "react-redux"
import { signup } from '../../redux/authSlice'
import type { AppDispatch, RootState } from '../../redux/store'
import eyeIcon from "@/assets/icons/eye.svg"
import eyeOffIcon from "@/assets/icons/eye-off.svg"

import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";


const SignupForm = () => {
    const dispatch = useDispatch<AppDispatch>()
    const { loading, error } = useSelector((state: RootState) => state.auth)

    const [showPassword, setShowPassword] = useState(false)
    const [isChecked, setIsChecked] = useState(false)

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
    })
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!isChecked) {
            toast.error('Please accept the terms and privacy policy')
            return
        }
        dispatch(signup(form))
    }
    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <h1 className="text-2xl font-bold">SignUp</h1>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                    <Label>First Name</Label>
                    <Input name="firstName" value={form.firstName} onChange={handleChange} />
                </div>
                <div>
                    <Label>Last Name</Label>
                    <Input name="lastName" value={form.lastName} onChange={handleChange} />
                </div>
            </div>

            <div>
                <Label>Email</Label>
                <Input type="email" name="email" value={form.email} onChange={handleChange} />
            </div>

            <div>
                <Label>Password</Label>
                <div className="relative">
                    <Input
                        name="password"
                        type={showPassword ? 'text' : 'password'}
                        value={form.password}
                        onChange={handleChange}
                    />
                    <span
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer"
                    >
                        {showPassword ? <FaEye /> : <FaEyeSlash />}
                    </span>
                </div>
            </div>

            <div className="flex items-center gap-3">
                <Checkbox
                    checked={isChecked}
                    onCheckedChange={(checked) => setIsChecked(checked === true)}
                />
                <p className="text-sm">I agree to terms & privacy policy</p>
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
                disabled={!isChecked || loading}
                className="w-full py-3 rounded-lg bg-green-500 text-white disabled:opacity-50"
            >
                {loading ? 'Signing up...' : 'Sign Up'}
            </button>

            <p className="text-sm text-center">
                Already have an account? <Link href="/login">Login</Link>
            </p>
        </form>
    )
}

export default SignupForm