import { useState } from 'react'
import {
    Trophy,
    GraduationCap,
    Target,
    Heart,
    BookOpen,
    Music,
    CalendarDays,
    Camera,
    Medal,
    Palette,
    Users,
    ChevronRight
} from 'lucide-react'

function About() {

    const [activeCategory, setActiveCategory] = useState('All')

    // Add new school events here whenever necessary.
    // Replace image URLs with your actual school photographs.

    const events = [
        {
            title: 'Inter-House Sports Competition',
            category: 'Sports',
            date: '2026',
            description: 'Our pupils showcase their sporting abilities, teamwork and competitive spirit.',
            image: '/sport.jpeg'
        },
        {
            title: 'Christmas Carol Celebration',
            category: 'Celebrations',
            date: '2026',
            description: 'A beautiful celebration filled with songs, performances and the joy of Christmas.',
            image: '/celebration.jpeg'
        },
        {
            title: 'Inter-Class Debate',
            category: 'Academics',
            date: '2026',
            description: 'Building confidence, public speaking skills and critical thinking among our pupils.',
            image: 'school1.jpeg'
        },
        {
            title: 'Cultural Day',
            category: 'Cultural',
            date: '2026',
            description: 'Celebrating our rich cultural heritage through traditional attire, music and dance.',
            image: 'celebration.jpeg'
        },
        {
            title: 'Creative Arts and Crafts',
            category: 'Creativity',
            date: '2026',
            description: 'Encouraging imagination, creativity and practical learning.',
            image: 'creativity.jpeg'
        },
        {
            title: 'Academic Excellence',
            category: 'Academics',
            date: '2026',
            description: 'Recognising the hard work, dedication and achievements of our pupils.',
            image: 'Royent 1.jpeg'
        }
    ]

    const categories = [
        'All',
        'Sports',
        'Celebrations',
        'Academics',
        'Cultural',
        'Creativity'
    ]

    const filteredEvents =
        activeCategory === 'All'
            ? events
            : events.filter(event => event.category === activeCategory)

    const activities = [
        {
            icon: Trophy,
            title: 'Sports Activities',
            description: 'We encourage physical fitness, teamwork, discipline and sportsmanship through various sporting activities.'
        },
        {
            icon: Music,
            title: 'Music & Carol',
            description: 'Our pupils express themselves through music, singing, dancing and memorable Christmas carol celebrations.'
        },
        {
            icon: BookOpen,
            title: 'Debates & Competitions',
            description: 'We develop confident speakers and critical thinkers through debates, quizzes, spelling bees and academic competitions.'
        },
        {
            icon: Palette,
            title: 'Arts & Creativity',
            description: 'We provide opportunities for pupils to explore their creative abilities through art, crafts, drama and other activities.'
        }
    ]

    const values = [
        'Discipline',
        'Integrity',
        'Excellence',
        'Creativity',
        'Respect',
        'Teamwork'
    ]

    return (
        <div className="bg-white">

            {/* HERO SECTION */}
            <section className="relative min-h-112.5 md:min-h-137.5 flex items-center justify-center text-center px-6">

                <img
                    src="/school1.jpeg"
                    alt="Students learning in school"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-blue-950/80"></div>

                <div className="relative z-10 max-w-3xl text-white">

                    <p className="text-red-400 font-semibold uppercase tracking-widest mb-4">
                        Welcome to Royent Academy
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Discover Who We Are
                    </h1>

                    <p className="text-blue-100 text-base md:text-lg leading-relaxed">
                        Building confident, responsible and knowledgeable learners
                        through quality education, creativity and character development.
                    </p>

                    <a
                        href="#our-story"
                        className="inline-block mt-8 bg-red-600 hover:bg-red-700 px-8 py-3 rounded-md font-semibold transition"
                    >
                        Explore Our School
                    </a>

                </div>
            </section>


            {/* ABOUT THE SCHOOL */}
            <section id="our-story" className="py-20 px-6 md:px-16">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                    <div>
                        <p className="text-red-600 font-semibold uppercase tracking-widest mb-3">
                            About Us
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-6">
                            Welcome to Royent Academy
                        </h2>

                        <p className="text-gray-600 leading-8 mb-5">
                            Royent Academy is committed to providing quality education
                            in a supportive and stimulating learning environment.
                            We believe that every child has unique abilities and deserves
                            the opportunity to discover, develop and achieve their full potential.
                        </p>

                        <p className="text-gray-600 leading-8">
                            Beyond classroom learning, we encourage our pupils to participate
                            in sports, cultural activities, competitions and creative experiences
                            that prepare them for life beyond the classroom.
                        </p>
                    </div>

                    <div>
                        <img
                            src="Royent 1.jpeg"
                            alt="School children learning"
                            className="rounded-2xl shadow-xl w-full h-87.5 object-cover"
                        />
                    </div>

                </div>
            </section>


            {/* VISION AND MISSION */}
            <section className="bg-blue-50 py-20 px-6 md:px-16">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">

                    <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-blue-800">
                        <Target size={38} className="text-blue-800 mb-5" />

                        <h3 className="text-2xl font-bold text-blue-950 mb-4">
                            Our Vision
                        </h3>

                        <p className="text-gray-600 leading-7">
                            To nurture a generation of knowledgeable, confident,
                            responsible and innovative individuals who make positive
                            contributions to society.
                        </p>
                    </div>

                    <div className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-red-600">
                        <Heart size={38} className="text-red-600 mb-5" />

                        <h3 className="text-2xl font-bold text-blue-950 mb-4">
                            Our Mission
                        </h3>

                        <p className="text-gray-600 leading-7">
                            To provide an engaging and supportive learning environment
                            that promotes academic excellence, good character,
                            creativity and lifelong learning.
                        </p>
                    </div>

                </div>
            </section>


            {/* CORE VALUES */}
            <section className="py-20 px-6 md:px-16">

                <div className="max-w-6xl mx-auto text-center">

                    <p className="text-red-600 font-semibold uppercase tracking-widest mb-3">
                        What We Stand For
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-12">
                        Our Core Values
                    </h2>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-5">

                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="bg-blue-50 p-6 rounded-xl hover:bg-blue-100 transition"
                            >
                                <Heart className="mx-auto text-red-600 mb-3" />
                                <h3 className="font-bold text-blue-950 text-lg">
                                    {value}
                                </h3>
                            </div>
                        ))}

                    </div>
                </div>
            </section>


            {/* SCHOOL ACTIVITIES */}
            <section className="bg-blue-950 py-20 px-6 md:px-16">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-14">

                        <p className="text-red-400 font-semibold uppercase tracking-widest mb-3">
                            Learning Beyond The Classroom
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Life at Royent Academy
                        </h2>

                        <p className="text-blue-100 max-w-2xl mx-auto leading-7">
                            Education is more than textbooks. We create opportunities
                            for our pupils to explore their interests, discover talents
                            and develop important life skills.
                        </p>

                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {activities.map((activity, index) => {
                            const Icon = activity.icon

                            return (
                                <div
                                    key={index}
                                    className="bg-white rounded-xl p-7 hover:-translate-y-2 transition duration-300"
                                >
                                    <Icon size={38} className="text-red-600 mb-5" />

                                    <h3 className="text-xl font-bold text-blue-950 mb-4">
                                        {activity.title}
                                    </h3>

                                    <p className="text-gray-600 leading-7 text-sm">
                                        {activity.description}
                                    </p>
                                </div>
                            )
                        })}

                    </div>

                </div>
            </section>


            {/* EVENTS AND ACTIVITIES GALLERY */}
            <section id="school-events" className="py-20 px-6 md:px-16">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12">

                        <p className="text-red-600 font-semibold uppercase tracking-widest mb-3">
                            Moments That Matter
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">
                            School Events & Activities
                        </h2>

                        <p className="text-gray-600 max-w-2xl mx-auto leading-7">
                            Take a look at some of the exciting activities, events
                            and experiences that make life at Royent Academy special.
                        </p>

                    </div>


                    {/* CATEGORY FILTERS */}
                    <div className="flex flex-wrap justify-center gap-3 mb-12">

                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-5 py-2 rounded-full text-sm font-semibold transition ${activeCategory === category
                                    ? 'bg-blue-900 text-white'
                                    : 'bg-blue-50 text-blue-900 hover:bg-blue-100'
                                    }`}
                            >
                                {category}
                            </button>
                        ))}

                    </div>


                    {/* EVENT CARDS */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        {filteredEvents.map((event, index) => (

                            <div
                                key={index}
                                className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition group"
                            >

                                <div className="overflow-hidden">

                                    <img
                                        src={event.image}
                                        alt={event.title}
                                        className="w-full h-60 object-cover group-hover:scale-105 transition duration-500"
                                    />

                                </div>

                                <div className="p-6">

                                    <div className="flex items-center justify-between mb-4">

                                        <span className="bg-blue-50 text-blue-900 text-xs font-bold px-3 py-2 rounded-full">
                                            {event.category}
                                        </span>

                                        <span className="text-gray-400 text-sm flex items-center gap-1">
                                            <CalendarDays size={14} />
                                            {event.date}
                                        </span>

                                    </div>

                                    <h3 className="text-xl font-bold text-blue-950 mb-3">
                                        {event.title}
                                    </h3>

                                    <p className="text-gray-600 text-sm leading-7">
                                        {event.description}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            </section>


            {/* WHY CHOOSE US */}
            <section className="bg-blue-50 py-20 px-6 md:px-16">

                <div className="max-w-6xl mx-auto text-center">

                    <p className="text-red-600 font-semibold uppercase tracking-widest mb-3">
                        Growing Together
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-12">
                        Why Royent Academy?
                    </h2>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                        <div className="p-6">
                            <GraduationCap size={42} className="mx-auto text-blue-900 mb-4" />
                            <h3 className="font-bold text-xl text-blue-950 mb-3">
                                Quality Education
                            </h3>
                            <p className="text-gray-600 leading-7">
                                Encouraging academic growth and a love for learning.
                            </p>
                        </div>

                        <div className="p-6">
                            <Users size={42} className="mx-auto text-blue-900 mb-4" />
                            <h3 className="font-bold text-xl text-blue-950 mb-3">
                                Supportive Environment
                            </h3>
                            <p className="text-gray-600 leading-7">
                                Creating a welcoming environment where every child matters.
                            </p>
                        </div>

                        <div className="p-6">
                            <Medal size={42} className="mx-auto text-blue-900 mb-4" />
                            <h3 className="font-bold text-xl text-blue-950 mb-3">
                                Holistic Development
                            </h3>
                            <p className="text-gray-600 leading-7">
                                Developing intellectual, physical, social and creative abilities.
                            </p>
                        </div>

                    </div>

                </div>
            </section>


            {/* CLOSING SECTION */}
            <section className="bg-blue-900 py-20 px-6 text-center">

                <div className="max-w-3xl mx-auto">

                    <Camera size={42} className="text-red-400 mx-auto mb-5" />

                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
                        Every Child Has a Story to Tell
                    </h2>

                    <p className="text-blue-100 leading-7 mb-8">
                        At Royent Academy, every lesson, activity and achievement
                        contributes to a brighter future.
                    </p>

                    <a
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-md font-semibold transition"
                    >
                        Contact Us
                        <ChevronRight size={18} />
                    </a>

                </div>

            </section>

        </div>
    )
}

export default About