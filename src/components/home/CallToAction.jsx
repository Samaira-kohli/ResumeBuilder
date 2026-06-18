import React from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'

const CallToAction = () => {
    return (
        <section id='contact' className="w-full py-24 px-6 md:px-16 lg:px-24 bg-gradient-to-b from-[#FAFAFA] via-[#fff2f580] to-[#FAFAFA] relative overflow-hidden">

            <div className='absolute top-10 left-10 w-72 h-72 rounded-full bg-[#f7c8d2]/20 blur-3xl'></div>
            <div className='absolute bottom-10 right-10 w-80 h-80 rounded-full bg-[#ffdbe3]/20 blur-3xl'></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div className='text-center'>
                    <span className="px-4 py-2 text-xs rounded-full bg-[#e60068] text-pink-50">
                        Reach Out To Us
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold md:font-semibold mt-5 text-zinc-900">
                        We'd love to hear from you.
                    </h1>

                    <p className="mt-4 text-zinc-600 max-w-2xl mx-auto leading-7">
                        Have questions, feedback or need assistance? Our team is always here to help you build resumes that open doors.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mt-16">

                    <div className="rounded-[28px] border border-white/70 bg-white/80 shadow-md p-8
                    hover:-translate-y-2 transition-all duration-300">
                        <div className='w-12 h-12 rounded-2xl bg-[#fbe7ec] text-[#E60067] flex items-center justify-center'>
                            <Mail size={20} />
                        </div>
                        <p className="text-lg font-semibold mt-4 text-zinc-800">Email Support</p>
                        <p className="text-zinc-500 mt-2 mb-5 text-sm leading-6">Our support team responds quickly to all your product and account queries.</p>
                        <a href="mailto:support@resumind.ai" className="text-[#E60067] font-semibold hover:underline">
                            support@resumind.ai
                        </a>
                    </div>

                    <div className="rounded-[28px] border border-white/70 bg-white/80 shadow-md p-8
                    hover:-translate-y-2 transition-all duration-300">
                        <div className='w-12 h-12 rounded-2xl bg-[#fbe7ec] text-[#E60067] flex items-center justify-center'>
                            <MapPin size={20} />
                        </div>
                        <p className="text-lg font-semibold mt-4 text-zinc-800">Visit Our Office</p>
                        <p className="text-zinc-500 mt-2 mb-5 text-sm leading-6">Come say hello or schedule an in-person consultation with our product team.</p>
                        <span className="text-[#E60067] font-semibold">
                            221B Career Avenue, Delhi
                        </span>
                    </div>

                    <div className="rounded-[28px] border border-white/70 bg-white/80 shadow-md p-8
                    hover:-translate-y-2 transition-all duration-300">
                        <div className='w-12 h-12 rounded-2xl bg-[#fbe7ec] text-[#E60067] flex items-center justify-center'>
                            <Phone size={20} />
                        </div>
                        <p className="text-lg font-semibold mt-4 text-zinc-800">Call Us Directly</p>
                        <p className="text-zinc-500 mt-2 mb-5 text-sm leading-6">Speak with our team during working hours for immediate assistance.</p>
                        <span className="text-[#E60067] font-semibold">
                            (+91) 9911853973
                        </span>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default CallToAction