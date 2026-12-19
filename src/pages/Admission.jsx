import {
    GraduationCap,
    BookOpen,
    Users,
    Award,
    FileText,
    ClipboardCheck,
    MessageCircle,
    CheckCircle,
    ArrowRight,
    HelpCircle,
    Send
} from 'lucide-react'

function Admission() {
    const whatsappNumber = '2349029324155'

    const handleSubmit = (e) => {
        e.preventDefault()

        const formData = new FormData(e.currentTarget)

        const parentName = formData.get('parentName')
        const phone = formData.get('phone')
        const email = formData.get('email')
        const childName = formData.get('childName')
        const classApplying = formData.get('classApplying')
        const message = formData.get('message')

        const whatsappMessage = `
Hello Royent Academy!

I would like to make an admission enquiry.

Parent/Guardian Name: ${parentName}
Phone Number: ${phone}
Email Address: ${email || 'Not provided'}
Child's Name: ${childName}
Class Applying For: ${classApplying}

Additional Information:
${message || 'None'}

Thank you.
    `

        const whatsappURL = `https://wa.me/${+2349029324155}?text=${encodeURIComponent(whatsappMessage)}`

        window.open(whatsappURL, '_blank', 'noopener,noreferrer')

        e.currentTarget.reset()
    }

    const programmes = [
        {
            icon: <Users size={30} />,
            title: 'Nursery School',
            description:
                'A warm and stimulating environment where young children develop essential social, communication and learning skills.'
        },
        {
            icon: <BookOpen size={30} />,
            title: 'Primary School',
            description:
                'Building strong academic foundations through engaging lessons, creativity and practical learning experiences.'
        },
        {
            icon: <GraduationCap size={30} />,
            title: 'Secondary School',
            description:
                'Preparing students for academic excellence, responsible citizenship and future opportunities.'
        }
    ]

    const requirements = [
        'Completed admission application form.',
        'Recent passport photographs of the child.',
        'Birth certificate or proof of age.',
        'Previous school report (where applicable).',
        'Other documents as may be requested by the school.'
    ]

    const admissionSteps = [
        {
            number: '01',
            title: 'Make an Enquiry',
            description:
                'Contact the school or complete the online admission enquiry form.'
        },
        {
            number: '02',
            title: 'Obtain the Admission Form',
            description:
                'Get information about the admission form and application requirements from the school.'
        },
        {
            number: '03',
            title: 'Submit Required Documents',
            description:
                'Provide the necessary documents for the admission process.'
        },
        {
            number: '04',
            title: 'Assessment and Review',
            description:
                'The school reviews the application and may arrange an assessment where applicable.'
        },
        {
            number: '05',
            title: 'Admission Confirmation',
            description:
                'Successful applicants receive further information about enrolment and resumption.'
        }
    ]

    const faqs = [
        {
            question: 'Which classes are available for admission?',
            answer:
                'Royent Academy provides Nursery, Primary and Secondary education. Contact the school to confirm available spaces.'
        },
        {
            question: 'Can I make an admission enquiry online?',
            answer:
                'Yes. Complete the online enquiry form on this page. Your details will be prepared as a WhatsApp message to the school.'
        },
        {
            question: 'Can parents visit the school?',
            answer:
                'Yes. Parents and guardians can contact the school to arrange a visit and learn more about our learning environment.'
        },
        {
            question: 'What documents are required?',
            answer:
                'Documents may include passport photographs, a birth certificate, previous school reports and a completed admission form.'
        }
    ]

    return (
        <div className="bg-white">

            {/* HERO SECTION */}
            <section className="relative bg-blue-950 text-white py-24 px-6 overflow-hidden">
                <div className="absolute top-0 right-0 w-72 h-72 bg-red-600 rounded-full opacity-10 blur-3xl"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <span className="text-red-400 font-semibold uppercase tracking-widest text-sm">
                        Admissions
                    </span>

                    <h1 className="text-4xl md:text-6xl font-bold mt-4 max-w-3xl leading-tight">
                        Give Your Child a Bright Start at Royent Academy
                    </h1>

                    <p className="text-blue-100 text-lg mt-6 max-w-2xl leading-relaxed">
                        We provide a supportive learning environment where children
                        are encouraged to discover their potential, develop confidence
                        and achieve excellence.
                    </p>

                    <div className="flex flex-wrap gap-4 mt-8">
                        <a
                            href="#enquiry"
                            className="bg-red-600 hover:bg-red-700 text-white px-7 py-4 rounded-lg font-semibold transition"
                        >
                            Make an Enquiry
                            <ArrowRight className="inline ml-2" size={18} />
                        </a>

                        <a
                            href="#programmes"
                            className="border border-white hover:bg-white hover:text-blue-950 px-7 py-4 rounded-lg font-semibold transition"
                        >
                            Explore Our Programmes
                        </a>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto text-center">
                    <GraduationCap className="mx-auto text-red-600 mb-5" size={48} />

                    <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
                        Welcome to Royent Academy
                    </h2>

                    <p className="text-gray-600 leading-8 mt-6">
                        Choosing the right school is an important decision for every
                        parent. At Royent Academy, we are committed to providing
                        quality education in an environment that encourages learning,
                        discipline, creativity and personal development.
                    </p>

                    <p className="text-gray-600 leading-8 mt-4">
                        We welcome parents and guardians who desire a meaningful
                        educational experience for their children.
                    </p>
                </div>
            </section>

            {/* WHY CHOOSE US */}
            <section className="bg-blue-50 py-20 px-6">
                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12">
                        <span className="text-red-600 font-semibold uppercase text-sm tracking-wider">
                            Why Royent Academy?
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
                            An Environment to Learn and Grow
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {[
                            {
                                icon: <Award size={30} />,
                                title: 'Academic Excellence',
                                description: 'Encouraging learning and the pursuit of excellence.'
                            },
                            {
                                icon: <Users size={30} />,
                                title: 'Supportive Environment',
                                description: 'Promoting positive relationships and development.'
                            },
                            {
                                icon: <BookOpen size={30} />,
                                title: 'Learning Experiences',
                                description: 'Encouraging curiosity, creativity and discovery.'
                            },
                            {
                                icon: <GraduationCap size={30} />,
                                title: 'Personal Development',
                                description: 'Helping learners build confidence and responsibility.'
                            }
                        ].map((item, index) => (
                            <div
                                key={index}
                                className="bg-white p-7 rounded-xl shadow-sm hover:shadow-lg transition"
                            >
                                <div className="text-red-600 mb-5">
                                    {item.icon}
                                </div>

                                <h3 className="text-xl font-bold text-blue-950 mb-3">
                                    {item.title}
                                </h3>

                                <p className="text-gray-600 leading-7">
                                    {item.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* ACADEMIC PROGRAMMES */}
            <section id="programmes" className="py-20 px-6">
                <div className="max-w-7xl mx-auto">

                    <div className="text-center mb-12">
                        <span className="text-red-600 font-semibold uppercase text-sm tracking-wider">
                            Our Programmes
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
                            Educational Levels
                        </h2>

                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            We provide learning opportunities across different stages
                            of a child's educational journey.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">

                        {programmes.map((programme, index) => (
                            <div
                                key={index}
                                className="border border-gray-200 rounded-2xl p-8 hover:border-blue-800 hover:shadow-lg transition"
                            >
                                <div className="bg-blue-100 text-blue-900 w-16 h-16 rounded-xl flex items-center justify-center mb-6">
                                    {programme.icon}
                                </div>

                                <h3 className="text-2xl font-bold text-blue-950 mb-4">
                                    {programme.title}
                                </h3>

                                <p className="text-gray-600 leading-7">
                                    {programme.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* ADMISSION REQUIREMENTS */}
            <section className="bg-blue-950 py-20 px-6 text-white">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                    <div>
                        <span className="text-red-400 font-semibold uppercase tracking-wider text-sm">
                            What You Need
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold mt-3">
                            Admission Requirements
                        </h2>

                        <p className="text-blue-100 mt-5 leading-8">
                            Parents and guardians are encouraged to prepare the
                            necessary documents to support the admission process.
                        </p>
                    </div>

                    <div className="bg-white text-gray-800 rounded-2xl p-8">
                        <h3 className="text-xl font-bold text-blue-950 mb-6">
                            Required Documents
                        </h3>

                        <div className="space-y-5">
                            {requirements.map((requirement, index) => (
                                <div key={index} className="flex gap-3 items-start">
                                    <CheckCircle className="text-green-600 shrink-0 mt-1" size={20} />

                                    <p className="text-gray-600">
                                        {requirement}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>
            </section>

            {/* ADMISSION PROCESS */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-14">
                        <span className="text-red-600 font-semibold uppercase text-sm tracking-wider">
                            How It Works
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
                            Our Admission Process
                        </h2>
                    </div>

                    <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">

                        {admissionSteps.map((step, index) => (
                            <div key={index} className="relative">
                                <div className="text-red-600 text-3xl font-bold mb-4">
                                    {step.number}
                                </div>

                                <h3 className="text-lg font-bold text-blue-950 mb-3">
                                    {step.title}
                                </h3>

                                <p className="text-gray-600 text-sm leading-7">
                                    {step.description}
                                </p>
                            </div>
                        ))}

                    </div>
                </div>
            </section>

            {/* ONLINE ADMISSION ENQUIRY FORM */}
            <section id="enquiry" className="bg-blue-50 py-20 px-6">
                <div className="max-w-4xl mx-auto">

                    <div className="text-center mb-10">
                        <span className="text-red-600 font-semibold uppercase tracking-wider text-sm">
                            Online Admission Enquiry
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950 mt-3">
                            Start Your Child's Admission Journey
                        </h2>

                        <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
                            Interested in enrolling your child at Royent Academy?
                            Complete the form below and send your enquiry directly
                            to us through WhatsApp.
                        </p>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="bg-white p-6 md:p-10 rounded-2xl shadow-lg space-y-6"
                    >

                        <div className="grid md:grid-cols-2 gap-6">

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Parent/Guardian Name *
                                </label>

                                <input
                                    type="text"
                                    name="parentName"
                                    required
                                    placeholder="Enter your full name"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Phone Number *
                                </label>

                                <input
                                    type="tel"
                                    name="phone"
                                    required
                                    placeholder="Enter your phone number"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Email Address
                                </label>

                                <input
                                    type="email"
                                    name="email"
                                    placeholder="Enter your email address"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-700 font-medium mb-2">
                                    Child's Name *
                                </label>

                                <input
                                    type="text"
                                    name="childName"
                                    required
                                    placeholder="Enter child's full name"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                                />
                            </div>

                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                Class Applying For *
                            </label>

                            <select
                                name="classApplying"
                                required
                                defaultValue=""
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white focus:outline-none focus:ring-2 focus:ring-blue-600"
                            >
                                <option value="" disabled>
                                    Select a class
                                </option>

                                <option value="Nursery">Nursery</option>
                                <option value="Primary">Primary</option>
                                <option value="Junior Secondary">Junior Secondary</option>
                                <option value="Senior Secondary">Senior Secondary</option>
                            </select>
                        </div>

                        <div>
                            <label className="block text-gray-700 font-medium mb-2">
                                Additional Information
                            </label>

                            <textarea
                                name="message"
                                rows="4"
                                placeholder="Enter any additional information or questions..."
                                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-950 hover:bg-red-600 text-white font-semibold py-4 rounded-lg transition duration-300 flex items-center justify-center gap-2"
                        >
                            <Send size={20} />
                            Submit Admission Enquiry
                        </button>

                        <p className="text-sm text-gray-500 text-center">
                            Your enquiry will open in WhatsApp for you to review and send.
                        </p>

                    </form>
                </div>
            </section>

            {/* FREQUENTLY ASKED QUESTIONS */}
            <section className="py-20 px-6">
                <div className="max-w-4xl mx-auto">

                    <div className="text-center mb-12">
                        <HelpCircle className="mx-auto text-red-600 mb-4" size={42} />

                        <h2 className="text-3xl md:text-4xl font-bold text-blue-950">
                            Frequently Asked Questions
                        </h2>

                        <p className="text-gray-600 mt-4">
                            Find answers to some common admission questions.
                        </p>
                    </div>

                    <div className="space-y-5">
                        {faqs.map((faq, index) => (
                            <div
                                key={index}
                                className="border border-gray-200 rounded-xl p-6"
                            >
                                <h3 className="text-lg font-bold text-blue-950 mb-3">
                                    {faq.question}
                                </h3>

                                <p className="text-gray-600 leading-7">
                                    {faq.answer}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </section>

            {/* FINAL CALL TO ACTION */}
            <section className="bg-red-600 py-16 px-6 text-white">
                <div className="max-w-5xl mx-auto text-center">

                    <h2 className="text-3xl md:text-4xl font-bold">
                        Ready to Join Royent Academy?
                    </h2>

                    <p className="mt-5 text-red-100 max-w-2xl mx-auto leading-7">
                        Take the first step towards your child's educational journey.
                        Contact us today for admission enquiries and further information.
                    </p>

                    <a
                        href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hello Royent Academy! I would like to make an admission enquiry.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 mt-8 bg-white text-blue-950 hover:bg-blue-950 hover:text-white px-8 py-4 rounded-lg font-bold transition"
                    >
                        <MessageCircle size={20} />
                        Chat With Us on WhatsApp
                    </a>

                </div>
            </section>

        </div>
    )
}

export default Admission