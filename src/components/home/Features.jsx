import React from 'react'
import {
    Download,
    LayoutTemplate,
    Sparkles
} from 'lucide-react'

const Features = () => {

    const features = [
        {
            icon: <LayoutTemplate size={26} />,
            title: "Professional Templates",
            description:
                "Choose modern ATS-friendly templates designed to impress recruiters."
        },
        {
            icon: <Sparkles size={26} />,
            title: "Smart Suggestions",
            description:
                "Receive intelligent recommendations to strengthen your resume."
        },
        {
            icon: <Download size={26} />,
            title: "Export Instantly",
            description:
                "Download professional resumes in PDF format with one click."
        },
    ]

    return (
        <section
            id="features"
            className="overflow-hidden md:py-28 py-5 px-6 md:px-12 bg-gradient-to-b from-[#FAFAFA] via-white to-[#FAFAFA] bg-amber-700"
        >

            <div className="max-w-7xl mx-auto">

                {/* Heading */}
                <div className="text-center max-w-3xl mx-auto">

                    <h2 className="text-3xl md:text-5xl font-bold text-zinc-900 leading-tight">
                        Everything You Need   
                            To Build Your Dream Resume
                        
                    </h2>

                    <p className="mt-2 text-sm md:text-lg mx-auto max-w-2xl text-zinc-600 md:leading-7 leading-5">
                        Powerful AI tools and beautifully designed templates
                        to help you create resumes that stand out and land interviews.
                    </p>

                </div>

                {/* Cards */}

                <div className="grid grid-cols-1 md:px-20 lg:grid-cols-3 gap-7 md:mt-14 mt-10">

                    {features.map((feature, index) => (

                        <div
                            key={index}
                            className="
                            bg-[#E60067]
                            rounded-3xl
                            md:p-8 shadow-md p-5
                            flex flex-col justify-center items-center
                            hover:-translate-y-2
                            hover:shadow-xl
                            transition-all
                            duration-300
                            "
                        >

                            <div
                                className="
                                md:w-14
                                md:h-14
                                md:p-0
                                w-10 h-10 p-2
                                rounded-2xl
                                bg-pink-50
                                text-pink-700
                                flex
                                items-center
                                justify-center
                                "
                            >
                                {feature.icon}
                            </div>

                            <h3 className="mt-4 md:text-2xl text-center  font-semibold text-white">
                                {feature.title}
                            </h3>

                            <p className="mt-1 text-center text-white md:leading-5 text-xs md:text-sm">
                                {feature.description}
                            </p>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    )
}

export default Features