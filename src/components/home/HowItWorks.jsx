import React from 'react'
import { ArrowRight, Sparkles } from 'lucide-react'

const HowItWorks = () => {

    return (

        <section className="mt:py-32 py-20 px-6 md:px-12 bg-[#FAFAFA]">

            <div className="max-w-7xl mx-auto">

                {/* Heading */}

                <div className="text-center max-w-3xl mx-auto">

                    <h2 className="md:mt-3 text-4xl md:text-5xl font-bold text-zinc-900">
                        Turn Basic Resumes
                        <span className="block text-[#E60067]">
                            Into Interview Magnets
                        </span>
                    </h2>

                    <p className="mt-5 text-zinc-600 text-sm md:text-lg leading-5 md:leading-7">
                        Let AI strengthen your resume with better wording,
                        stronger achievements and ATS optimization.
                    </p>

                </div>

                {/* Showcase */}

                <div className="flex flex-col md:flex-row justify-center gap-8 md:mt-20 items-center ">

                    {/* Before */}
                    <div className=''></div>
                    <div
                        className="
                        md:w-[30%]
                        md:h-[35%]
                        bg-white
                        border
                        border-zinc-200
                        rounded-3xl
                        p-8
                        shadow-md
                        md:rotate-[-3deg]
                        "
                    >

                        <p className="text-xs md:text-sm font-semibold text-zinc-400">
                            BEFORE
                        </p>

                        <div className="mt-6 md:space-y-4 space-y-1">

                            <div className="h-3 bg-zinc-200 rounded-full w-4/5"></div>

                            <div className="h-3 bg-zinc-200 rounded-full w-3/5"></div>

                            <div className="h-3 bg-zinc-200 rounded-full"></div>

                            <div className="h-3 bg-zinc-200 rounded-full w-3/4"></div>

                            <div className="h-3 bg-zinc-200 rounded-full w-2/3"></div>

                        </div>

                        <p className="md:mt-8 mt-2 text-xs md:text-sm text-zinc-500 italic">
                            "Worked on frontend development projects."
                        </p>

                    </div>

                    {/* Center */}

                    <div className="flex  flex-col items-center">

                        <div
                            className="
                            md:w-20
                            md:h-20
                            h-10 w-10
                            rounded-full
                            bg-[#E60067]
                            text-white
                            flex
                            items-center
                            justify-center
                            shadow-lg
                            "
                        >

                            <ArrowRight size={32} className="rotate-[90deg] md:rotate-[0deg]"/>

                        </div>

                    </div>

                    {/* After */}

                    <div
                        className="
                        md:w-[30%]
                        md:h-[35%]
                        bg-[#E60067]
                        rounded-3xl
                        p-8
                        shadow-md
                        text-white
                        md:rotate-[3deg]
                        "
                    >

                        <p className="text-xs md:text-sm font-semibold text-pink-200">
                            AFTER
                        </p>

                        <div className="mt-6 md:space-y-4 space-y-2">

                            <div className="h-3 bg-white/30 rounded-full w-4/5"></div>

                            <div className="h-3 bg-white/30 rounded-full"></div>

                            <div className="h-3 bg-white/30 rounded-full w-3/4"></div>

                            <div className="h-3 bg-white/30 rounded-full w-2/3"></div>

                        </div>

                        <p className="md:mt-8 mt-2 text-xs md:text-sm italic">
                            "Built scalable frontend applications improving
                            performance by 32% and enhancing UX."
                        </p>

                    </div>

                </div>

            </div>

        </section>

    )
}

export default HowItWorks