import Link from 'next/link'

export default function AuthLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <div className="w-full max-w-md p-6 bg-white rounded-xl shadow-md">
                {/* if we want logo on auth pages then  */}
                {/* <Link href="/" className="block text-center font-bold text-xl mb-6">
                    MyApp
                </Link> */}
                {children}
            </div>
        </div>
    )
}
