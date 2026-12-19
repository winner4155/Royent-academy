
import {
    MessageCircle,
    Mail,
    Phone,
    MapPin,
    Clock
} from 'lucide-react'

function Contact() {

    const whatsappNumber = '234XXXXXXXXXX'
    const phoneNumber = '+234XXXXXXXXXX'
    const emailAddress = 'school@example.com'

    // WhatsApp message
    const whatsappMessage = encodeURIComponent(
        'Hello Royent Academy, I would like to make an enquiry.'
    )

    // Email subject and message
    const emailSubject = encodeURIComponent(
        'Enquiry - Royent Academy'
    )

    const emailBody = encodeURIComponent(
        'Hello Royent Academy,\n\nI would like to make an enquiry.\n\nThank you.'
    )

    return (
        <main className="bg-white">

            {/* Page Header */}
            <section className="bg-blue-900 text-white py-20 px-6 text-center">

                <p className="text-red-400 font-semibold uppercase tracking-widest mb-3">
                    Get In Touch
                </p>

                <h1 className="text-4xl md:text-5xl font-bold mb-5">
                    Contact Royent Academy
                </h1>

                <p className="text-blue-100 max-w-2xl mx-auto leading-relaxed">
                    Have questions about admissions, academics or school
                    activities? We are happy to hear from you.
                </p>

            </section>


            {/* Contact Options */}
            <section className="py-20 px-6">

                <div className="max-w-6xl mx-auto">

                    <div className="text-center mb-12">

                        <h2 className="text-3xl font-bold text-blue-900 mb-4">
                            How Can We Help You?
                        </h2>

                        <p className="text-gray-600">
                            Choose your preferred way to contact us.
                        </p>

                    </div>


                    <div className="grid md:grid-cols-3 gap-8">

                        {/* WhatsApp */}
                        <div className="border border-gray-200 rounded-xl p-8 text-center shadow-sm hover:shadow-lg transition">

                            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">

                                <MessageCircle
                                    size={32}
                                    className="text-green-600"
                                />

                            </div>

                            <h3 className="text-xl font-bold text-blue-900 mb-3">
                                WhatsApp
                            </h3>

                            <p className="text-gray-600 mb-6">
                                Chat with us directly for enquiries and assistance.
                            </p>

                            <a
                                href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block bg-green-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-green-700 transition"
                            >
                                Chat on WhatsApp
                            </a >

                        </div >


                        {/* Email */}
                        < div className="border border-gray-200 rounded-xl p-8 text-center shadow-sm hover:shadow-lg transition" >

                            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">

                                <Mail
                                    size={32}
                                    className="text-blue-700"
                                />

                            </div>

                            <h3 className="text-xl font-bold text-blue-900 mb-3">
                                Email Us
                            </h3>

                            <p className="text-gray-600 mb-6">
                                Send us an email for detailed questions and enquiries.
                            </p>

                            <a
                                href={`mailto:${emailAddress}?subject=${emailSubject}&body=${emailBody}`}
                                className="inline-block bg-blue-800 text-white px-6 py-3 rounded-md font-semibold hover:bg-red-600 transition"
                            >
                                Send an Email
                            </a>

                        </div >


                        {/* Phone Call */}
                        < div className="border border-gray-200 rounded-xl p-8 text-center shadow-sm hover:shadow-lg transition" >

                            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">

                                <Phone
                                    size={32}
                                    className="text-red-600"
                                />

                            </div>

                            <h3 className="text-xl font-bold text-blue-900 mb-3">
                                Call Us
                            </h3>

                            <p className="text-gray-600 mb-6">
                                Speak with our school representatives directly.
                            </p>

                            <a
                                href={`tel:${phoneNumber}`}
                                className="inline-block bg-blue-800 text-white px-6 py-3 rounded-md font-semibold hover:bg-red-600 transition"
                            >
                                Call the School
                            </a>

                        </div >

                    </div >

                </div >

            </section >


            {/* Additional Information */}
            < section className="bg-blue-50 py-16 px-6" >

                <div className="max-w-5xl mx-auto">

                    <h2 className="text-3xl font-bold text-blue-900 text-center mb-10">
                        Visit or Contact Us
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">

                        {/* School Address */}
                        <div className="bg-white p-7 rounded-xl shadow-sm">

                            <MapPin
                                className="text-red-600 mb-4"
                                size={30}
                            />

                            <h3 className="text-xl font-bold text-blue-900 mb-3">
                                School Address
                            </h3>

                            <p className="text-gray-600">
                                Royent Academy, DBS Road.
                                <br />
                                [Add complete school address]
                            </p>

                        </div>


                        {/* Office Hours */}
                        <div className="bg-white p-7 rounded-xl shadow-sm">

                            <Clock
                                className="text-red-600 mb-4"
                                size={30}
                            />

                            <h3 className="text-xl font-bold text-blue-900 mb-3">
                                Office Hours
                            </h3>

                            <p className="text-gray-600">
                                Monday – Friday
                                <br />
                                [Add official office hours]
                            </p>

                        </div>

                    </div>

                </div>

            </section >

        </main >
    )
}

export default Contact

