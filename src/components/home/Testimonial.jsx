import React from 'react'
import Title from './Title'
import { Quote } from 'lucide-react'

const Testimonial = () => {
    const cardsData = [
        {
            image: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=200',
            name: 'Briar Martin',
            handle: '@neilstellar',
            review: 'This AI builder transformed my outdated CV into a recruiter-ready resume within minutes. I started getting more interview callbacks almost instantly.'
        },
        {
            image: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200',
            name: 'Avery Johnson',
            handle: '@averywrites',
            review: 'The ATS optimization suggestions were the best part. It highlighted exactly what recruiters and systems were looking for in my resume.'
        },
        {
            image: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&auto=format&fit=crop&q=60',
            name: 'Jordan Lee',
            handle: '@jordantalks',
            review: 'Beautiful templates, smart content generation and effortless editing. Honestly felt like having a personal resume coach beside me.'
        },
        {
            image: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=200&auto=format&fit=crop&q=60',
            name: 'Sophia Brown',
            handle: '@careerwithsoph',
            review: 'I rebuilt my entire resume in under 15 minutes. The AI summaries and bullet points sounded far more professional than what I had before.'
        },
        {
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=60',
            name: 'Liam Carter',
            handle: '@liamhires',
            review: 'The design feels premium and the suggestions are actually useful. This made job applications so much faster and less stressful.'
        },
        {
            image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=60',
            name: 'Emma Wilson',
            handle: '@emmaworks',
            review: 'I loved how tailored everything felt. Instead of generic lines, the AI helped me write role-specific achievements that looked credible.'
        },
        {
            image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&auto=format&fit=crop&q=60',
            name: 'Noah Davis',
            handle: '@resumepro',
            review: 'Resumind gave me a polished ATS-friendly resume that finally looked competitive in today’s job market. Highly recommend it.'
        },
        {
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=60',
            name: 'Mia Anderson',
            handle: '@miacareer',
            review: 'Clean templates, elegant export and very intelligent keyword recommendations. This is easily the smoothest resume builder I have used.'
        },
    ];

    const CreateCard = ({ card }) => (
        <div
            className='w-80 shrink-0 mx-4 rounded-[28px] border border-white/70 bg-white backdrop-blur-xl p-5
            hover:-translate-y-2 transition-all shadow-sm duration-300 relative'
        >


            <div className='flex items-center gap-3'>
                <img className='size-10 rounded-full object-cover ring-2 ring-[#f5d4db]' src={card.image} alt="User" />

                <div className='flex flex-col'>
                    <p className='font-semibold text-zinc-800'>{card.name}</p>
                    <span className='text-xs text-zinc-500'>{card.handle}</span>
                </div>
            </div>

            <p className='text-[11.5px] leading-4 text-zinc-900 mt-4'>
                “{card.review}”
            </p>

            {/* Stars */}

            <div
                className='
                mt-1
                text-[#E60067]
                text-sm
                '
            >
                ★★★★★
            </div>
        </div>
    );

    return (
        <>
            <style>
                {`
                @keyframes marqueeScroll {
                    0% { transform: translateX(0%); }
                    100% { transform: translateX(-50%); }
                }

                .marquee-inner {
                    animation: marqueeScroll 38s linear infinite;
                }

                .marquee-reverse {
                    animation-direction: reverse;
                }
                `}
            </style>

            <section id='testimonials' className=' py-10 bg-[#FAFAFA] overflow-hidden relative'>

                <div className='relative z-10 flex flex-col gap-8'>

                    {/* Heading */}
                    <div className="text-center max-w-3xl mx-auto">

                        <h2 className="text-4xl md:text-5xl font-bold text-zinc-900 leading-tight">
                            Loved by
                            <span className="block text-[#E60067]">
                                Job seekers worldwide
                            </span>
                        </h2>

                        <p className="mt-2 mx-auto max-w-2xl text-zinc-600 leading-7">
                            Hear what our users say about us. We're always looking for ways to improve. If you have a positive experience with us, leave a review.
                        </p>

                    </div>

                    <div>
                        <div className="w-full mx-auto overflow-hidden relative ">

                        <div className="marquee-inner flex min-w-[200%] py-4">
                            {[...cardsData, ...cardsData].map((card, index) => (
                                <CreateCard key={index} card={card} />
                            ))}
                        </div>

                    </div>

                    <div className="w-full mx-auto overflow-hidden relative">

                        <div className="marquee-inner marquee-reverse flex min-w-[200%] py-4">
                            {[...cardsData.slice().reverse(), ...cardsData.slice().reverse()].map((card, index) => (
                                <CreateCard key={index} card={card} />
                            ))}
                        </div>
                    </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Testimonial