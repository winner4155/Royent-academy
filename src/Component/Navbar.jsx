import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Menu, X } from 'lucide-react'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Academics', path: '/academics' },
        { name: 'Admission', path: '/admission' },
        { name: 'Contact', path: '/contact' },
    ]

    return (
        <nav className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
            <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                    <div className="w-20 h-20 bg-blue-800 rounded-full flex items-center justify-center">
                        {/* <span className="text-white font-bold text-xl">RA</span> */}
                        <img
                            src="/royent logo.jpeg"
                            alt="school logo"
                            className="w-full h-full object-cover" />
                    </div>
                    <div>
                        <h1 className="text-blue-900 font-bold text-xl leading-tight">  ROYENT </h1>
                        <p className="text-gray-500 text-xs tracking-widest"> ACADEMY </p>
                    </div>
                </Link>
                <div className="hidden lg:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name} to={link.path} className="text-gray-700 hover:text-red-600 font-medium transition-colors duration-300" >  {link.name}
                        </Link>
                    ))}
                </div>
                <Link
                    to="/admission" className="hidden lg:inline-block bg-blue-800 text-white px-6 py-3 rounded-md font-semibold hover:bg-red-600 transition-colors duration-300" > Apply Now
                </Link>
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="lg:hidden text-blue-900"
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}>
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </div>
            {isOpen && (
                <div className="lg:hidden bg-white border-t px-6 py-5 space-y-5">

                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            onClick={() => setIsOpen(false)}
                            className="block text-gray-700 font-medium hover:text-red-600 transition" >
                            {link.name}
                        </Link>
                    ))}

                    <Link
                        to="/admission"
                        onClick={() => setIsOpen(false)}
                        className="block text-center bg-blue-800 text-white px-5 py-3 rounded-md hover:bg-red-600 transition" >
                        Apply Now
                    </Link>

                </div>
            )}

        </nav>
    )
}

export default Navbar