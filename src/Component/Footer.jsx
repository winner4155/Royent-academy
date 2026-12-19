import { Mail, Phone, MapPin } from 'lucide-react'
import { FaFacebook, FaInstagram } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <footer className="bg-blue-950 text-white">
            <div className="max-w-7xl mx-auto px-6 py-16">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    <div>
                        <h2 className="text-2xl font-bold mb-2"> ROYENT ACADEMY </h2>
                        <div className="w-14 h-1 bg-red-600 mb-5"></div>
                        <p className="text-blue-100 leading-relaxed"> Knowledge and Grace </p>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-5"> Quick Links </h3>
                        <ul className="space-y-3 text-blue-100">
                            <li><Link to="/" className="hover:text-red-400"> Home </Link></li>
                            <li><Link to="/about" className="hover:text-red-400"> About Us </Link></li>
                            <li><Link to="/academics" className="hover:text-red-400"> Academics </Link></li>
                            <li><Link to="/admissions" className="hover:text-red-400"> Admission</Link></li>
                            <li><Link to="/contact" className="hover:text-red-400"> Contact Us </Link></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-5"> Contact Us</h3>
                        <div className="space-y-4 text-blue-100">
                            <p className="flex gap-3 items-start">
                                <MapPin size={20} className="text-red-400 shrink-0" />
                                <span>Oracle of God ministries, Along DBS road, okpanam, Asaba Delta State.</span>
                            </p>
                            <p className="flex gap-3 items-center">
                                <Phone size={20} className="text-red-400 shrink-0" />
                                <span>+2349054837989</span>
                            </p>
                            <p className="flex gap-3 items-center">
                                <Mail size={20} className="text-red-400 shrink-0" />
                                <span>winnersamuc@gmail.com</span>
                            </p>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-lg font-bold mb-5"> Stay Connected </h3>
                        <p className="text-blue-100 mb-5"> Follow Royent Academy for updates, news and events.</p>
                        <div className="flex gap-4">

                            <a
                                href="#"
                                aria-label="Facebook"
                                className="bg-blue-800 p-3 rounded-full hover:bg-red-600 transition" >
                                <FaFacebook size={20} /></a>

                            <a
                                href="#"
                                aria-label="Instagram"
                                className="bg-blue-800 p-3 rounded-full hover:bg-red-600 transition" >
                                <FaInstagram size={20} /></a>
                        </div>
                    </div>
                </div>

                <div className="border-t border-blue-800 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-blue-200 text-sm"> © {new Date().getFullYear()} Royent Academy. All rights reserved.</p>
                    <p className="text-blue-200 text-sm">Designed with excellence. </p>
                </div>
            </div>
        </footer>
    )
}
export default Footer