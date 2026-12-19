import { useState } from 'react'
import {
    Bell,
    CalendarDays,
    Clock,
    BookOpen,
    Newspaper,
    Trophy,
    Megaphone,
    ArrowRight,
    X
} from 'lucide-react'

function Academics() {

    const [activeCategory, setActiveCategory] = useState('All')
    const [selectedNews, setSelectedNews] = useState(null)

    // ADD NEW SCHOOL NEWS AND DAILY ACTIVITIES HERE.
    // Replace the sample content and images with actual school updates.

    const newsItems = [
        {
            id: 1,
            title: 'School Resumption Announcement',
            category: 'Announcements',
            date: 'January 7, 2027',
            image: '/images/school-resumption.jpg',
            description: 'Royent Academy announces the resumption of academic activities for the new term.',
            content: 'Dear Parents and Guardians, this is to inform you that academic activities at Royent Academy are scheduled to resume on January 7, 2027. We look forward to welcoming our pupils and students back to school for another exciting and productive term. Parents and guardians are encouraged to make the necessary preparations for resumption.',
            featured: true
        },
        {
            id: 2,
            title: 'Learning Beyond the Classroom',
            category: 'Daily Activities',
            date: 'Add date',
            image: '/images/classroom-activity.jpg',
            description: 'Our pupils engage in interactive classroom activities designed to encourage creativity and practical learning.',
            content: 'Add the full story about the classroom activity here. You can explain what the pupils learnt, the teachers involved and the skills developed during the activity.',
            featured: false
        },
        {
            id: 3,
            title: 'Developing Confidence Through Debate',
            category: 'Academic News',
            date: 'Add date',
            image: '/images/debate.jpg',
            description: 'Debate activities provide pupils with opportunities to develop confidence, communication and critical thinking.',
            content: 'Write more about the debate competition, participating classes, topics discussed and outstanding performances.',
            featured: false
        },
        {
            id: 4,
            title: 'Promoting Sports and Physical Fitness',
            category: 'School Activities',
            date: 'Add date',
            image: '/images/sports.jpg',
            description: 'Pupils participate in sporting activities that encourage teamwork, discipline and healthy living.',
            content: 'Share details about the sporting activities, the pupils who participated and memorable moments from the event.',
            featured: false
        },
        {
            id: 5,
            title: 'Celebrating Creativity and Talent',
            category: 'School Activities',
            date: 'Add date',
            image: '/images/creative-arts.jpg',
            description: 'Our learners explore their creative abilities through arts, crafts, music and other activities.',
            content: 'Tell visitors about the creative activities and the wonderful talents displayed by the pupils.',
            featured: false
        }
    ]

    const categories = [
        'All',
        'Announcements',
        'Daily Activities',
        'Academic News',
        'School Activities'
    ]

    const filteredNews =
        activeCategory === 'All'
            ? newsItems
            : newsItems.filter(item => item.category === activeCategory)

    const upcomingEvents = [
        {
            title: 'School Resumption',
            date: 'January 7, 2027',
            description: 'Resumption of academic activities.'
        },
        {
            title: 'New Term Activities',
            date: 'To be announced',
            description: 'Details of upcoming school activities will be published here.'
        },
        {
            title: 'Academic Events',
            date: 'To be announced',
            description: 'Watch this space for academic competitions and special programmes.'
        }
    ]

    return (
        <div className="bg-white min-h-screen">

            {/* HERO SECTION */}
            <section className="relative py-24 md:py-32 px-6 text-center">

                <img
                    src="school1.jpeg"
                    alt="Students in a learning environment"
                    className="absolute inset-0 w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-blue-950/85"></div>

                <div className="relative z-10 max-w-3xl mx-auto">

                    <p className="text-red-400 font-bold uppercase tracking-widest mb-4">
                        Royent Academy
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                        School News & Updates
                    </h1>

                    <p className="text-blue-100 text-base md:text-lg leading-8">
                        Stay informed about the latest happenings, announcements,
                        academic activities and memorable moments at Royent Academy.
                    </p>

                </div>
            </section>


            {/* LATEST ANNOUNCEMENT */}
            <section className="px-6 md:px-16 -mt-8 relative z-20">

                <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-lg border-l-4 border-red-600 p-6 md:p-8">

                    <div className="flex flex-col md:flex-row gap-5 items-start">

                        <div className="bg-red-50 p-4 rounded-full">
                            <Megaphone className="text-red-600" size={30} />
                        </div>

                        <div className="flex-1">

                            <div className="flex flex-wrap gap-2 items-center mb-3">
                                <span className="text-red-600 font-bold text-sm uppercase">
                                    Latest Announcement
                                </span>

                                <span className="bg-red-100 text-red-700 text-xs px-3 py-1 rounded-full">
                                    Important
                                </span>
                            </div>

                            <h2 className="text-xl md:text-2xl font-bold text-blue-950 mb-3">
                                School Resumption – January 7, 2027
                            </h2>

                            <p className="text-gray-600 leading-7 mb-4">
                                We look forward to welcoming our pupils and students
                                back to school as we begin another exciting academic term.
                                Parents and guardians are encouraged to prepare their
                                children for resumption.
                            </p>

                            <p className="text-sm text-gray-400 flex items-center gap-2">
                                <CalendarDays size={16} />
                                January 7, 2027
                            </p>

                        </div>

                    </div>
                </div>
            </section>


            {/* NEWS INTRODUCTION */}
            <section className="pt-20 pb-10 px-6 md:px-16">

                <div className="max-w-7xl mx-auto">

                    <div className="flex items-center gap-3 mb-4">
                        <Newspaper className="text-red-600" size={30} />

                        <p className="text-red-600 font-bold uppercase tracking-widest text-sm">
                            What's Happening?
                        </p>
                    </div>

                    <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">
                        Latest News & Activities
                    </h2>

                    <p className="text-gray-600 max-w-2xl leading-7">
                        From everyday classroom experiences to special celebrations
                        and academic achievements, discover the stories and activities
                        happening in our school community.
                    </p>

                </div>
            </section>


            {/* CATEGORY FILTER */}
            <section className="px-6 md:px-16 pb-8">

                <div className="max-w-7xl mx-auto flex gap-3 overflow-x-auto pb-3">

                    {categories.map(category => (

                        <button
                            key={category}
                            onClick={() => setActiveCategory(category)}
                            className={`shrink-0 px-5 py-3 rounded-full text-sm font-semibold transition ${activeCategory === category
                                ? 'bg-blue-900 text-white'
                                : 'bg-blue-50 text-blue-900 hover:bg-blue-100'
                                }`}
                        >
                            {category}
                        </button>

                    ))}

                </div>
            </section>


            {/* NEWS CARDS */}
            <section className="px-6 md:px-16 pb-20">

                <div className="max-w-7xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-8">

                    {filteredNews.map(item => (

                        <article
                            key={item.id}
                            className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition"
                        >

                            <div className="relative overflow-hidden">

                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="w-full h-56 object-cover hover:scale-105 transition duration-500"
                                />

                                {item.featured && (
                                    <span className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-2 rounded">
                                        Featured
                                    </span>
                                )}

                            </div>

                            <div className="p-6">

                                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">

                                    <span className="text-blue-800 bg-blue-50 px-3 py-2 rounded-full text-xs font-semibold">
                                        {item.category}
                                    </span>

                                    <span className="text-gray-400 text-xs flex items-center gap-1">
                                        <CalendarDays size={14} />
                                        {item.date}
                                    </span>

                                </div>

                                <h3 className="text-xl font-bold text-blue-950 mb-3">
                                    {item.title}
                                </h3>

                                <p className="text-gray-600 text-sm leading-7 mb-5">
                                    {item.description}
                                </p>

                                <button
                                    onClick={() => setSelectedNews(item)}
                                    className="text-red-600 font-bold text-sm flex items-center gap-2 hover:gap-3 transition-all"
                                >
                                    Read More
                                    <ArrowRight size={17} />
                                </button>

                            </div>

                        </article>

                    ))}

                </div>

                {filteredNews.length === 0 && (
                    <p className="text-center text-gray-500 py-12">
                        No news available in this category yet.
                    </p>
                )}

            </section>


            {/* NEWS DETAILS POPUP */}
            {selectedNews && (

                <div
                    className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
                    onClick={() => setSelectedNews(null)}
                >

                    <div
                        className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                        onClick={event => event.stopPropagation()}
                    >

                        <div className="relative">

                            <img
                                src={selectedNews.image}
                                alt={selectedNews.title}
                                className="w-full h-64 object-cover"
                            />

                            <button
                                onClick={() => setSelectedNews(null)}
                                className="absolute top-4 right-4 bg-white rounded-full p-2 shadow"
                                aria-label="Close news"
                            >
                                <X size={22} />
                            </button>

                        </div>

                        <div className="p-6 md:p-8">

                            <span className="text-red-600 text-sm font-bold">
                                {selectedNews.category}
                            </span>

                            <h2 className="text-2xl font-bold text-blue-950 mt-3 mb-4">
                                {selectedNews.title}
                            </h2>

                            <p className="text-gray-400 text-sm flex items-center gap-2 mb-5">
                                <CalendarDays size={16} />
                                {selectedNews.date}
                            </p>

                            <p className="text-gray-600 leading-8">
                                {selectedNews.content}
                            </p>

                        </div>

                    </div>
                </div>

            )}


            {/* UPCOMING EVENTS */}
            <section className="bg-blue-50 py-20 px-6 md:px-16">

                <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12">

                    <div>

                        <p className="text-red-600 font-bold uppercase tracking-widest text-sm mb-3">
                            Mark Your Calendar
                        </p>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mb-5">
                            Upcoming School Events
                        </h2>

                        <p className="text-gray-600 leading-8">
                            Stay ahead of important dates and activities.
                            We will regularly update this section with upcoming
                            programmes and school announcements.
                        </p>

                    </div>

                    <div className="space-y-5">

                        {upcomingEvents.map((event, index) => (

                            <div
                                key={index}
                                className="bg-white rounded-xl p-6 flex gap-5 shadow-sm"
                            >

                                <div className="bg-blue-100 p-4 rounded-lg h-fit">
                                    <CalendarDays className="text-blue-900" size={25} />
                                </div>

                                <div>

                                    <h3 className="font-bold text-blue-950 text-lg mb-2">
                                        {event.title}
                                    </h3>

                                    <p className="text-red-600 text-sm font-semibold mb-2">
                                        {event.date}
                                    </p>

                                    <p className="text-gray-600 text-sm leading-6">
                                        {event.description}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>
            </section>


            {/* CLOSING SECTION */}
            <section className="bg-blue-950 py-16 px-6 text-center">

                <Bell className="text-red-400 mx-auto mb-5" size={38} />

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-5">
                    Stay Connected With Royent Academy
                </h2>

                <p className="text-blue-100 max-w-2xl mx-auto leading-8">
                    Keep checking this page for the latest school news,
                    announcements, activities and exciting updates.
                </p>

            </section>

        </div>
    )
}

export default Academics