import { Link } from 'react-router-dom'
import {
    ArrowRight,
    BookOpen,
    Users,
    Award
} from 'lucide-react'

function Home() {
    return (
        <main>

            <section className="bg-blue-900 text-white">

                <div className="max-w-7xl mx-auto px-6 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center">

                    <div>

                        <p className="text-red-400 uppercase tracking-widest font-semibold mb-4">
                            Welcome to Royent Academy
                        </p>

                        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                            Building Bright Minds for a Brighter Future.
                        </h1>

                        <p className="text-blue-100 text-lg leading-relaxed mb-8">
                            We provide a nurturing learning environment where
                            knowledge, character and creativity come together
                            to shape tomorrow's leaders.
                        </p>

                        <div className="flex flex-wrap gap-4">

                            <Link
                                to="/admissions"
                                className="bg-white text-blue-900 px-7 py-3 rounded-md font-semibold hover:bg-red-600 hover:text-white transition duration-300"
                            >
                                Enrol Today
                                <ArrowRight className="inline ml-2" size={18} />
                            </Link>

                            <Link
                                to="/about"
                                className="border border-white text-white px-7 py-3 rounded-md hover:bg-white hover:text-blue-900 transition duration-300"
                            >
                                Discover More
                            </Link>

                        </div>

                    </div>


                    <div className="h-80 md:h-112.5 rounded-2xl overflow-hidden shadow-xl">

                        <img
                            src="/Royent 1.jpeg"
                            alt="Students learning in a classroom"
                            className="w-full h-full object-cover"
                        />

                    </div>

                </div>

            </section>


            <section className="py-20 px-6 bg-white">

                <div className="max-w-7xl mx-auto text-center">

                    <p className="text-red-600 font-semibold uppercase tracking-widest mb-3">
                        Who We Are
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-blue-900 mb-6">
                        Welcome to Royent Academy
                    </h2>

                    <p className="max-w-3xl mx-auto text-gray-600 leading-relaxed text-lg">
                        At Royent Academy, we believe every child has the
                        potential to achieve greatness. Our commitment is to
                        academic excellence, good character development and
                        preparing pupils and students for a successful future.
                    </p>

                    <Link
                        to="/about"
                        className="inline-block mt-8 text-blue-800 font-semibold hover:text-red-600 transition"
                    >
                        Learn More About Us →
                    </Link>

                </div>

            </section>


            <section className="bg-blue-50 py-20 px-6">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12">

                        <p className="text-red-600 font-semibold uppercase tracking-widest mb-3">
                            Why Choose Us
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-900">
                            The Royent Advantage
                        </h2>

                        <p className="text-gray-600 mt-4">
                            Creating an environment where every learner can thrive.
                        </p>

                    </div>


                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">


                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">

                            <BookOpen className="text-blue-800 mb-5" size={40} />

                            <h3 className="text-xl font-bold text-blue-900 mb-3">
                                Academic Excellence
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Quality teaching and effective learning that
                                encourage pupils and students to reach their potential.
                            </p>

                        </div>



                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">

                            <Users className="text-blue-800 mb-5" size={40} />

                            <h3 className="text-xl font-bold text-blue-900 mb-3">
                                Experienced Teachers
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Dedicated educators committed to guiding,
                                supporting and inspiring every learner.
                            </p>

                        </div>


                        <div className="bg-white p-8 rounded-xl shadow-sm hover:shadow-lg transition">

                            <Award className="text-blue-800 mb-5" size={40} />

                            <h3 className="text-xl font-bold text-blue-900 mb-3">
                                Character Development
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                We nurture discipline, confidence, creativity
                                and responsible leadership.
                            </p>

                        </div>

                    </div>

                </div>

            </section>

        </main>
    )
}

export default Home