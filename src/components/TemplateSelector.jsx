import React, { act, useState } from 'react'

const TemplateSelector = ({setResumeData, data}) => {
    const [showTemp, setShowTemp] = useState(false)
    const [active, setActive] = useState(data?.template || 'classic')
    const templates = [
        {
            id: "classic",
            name: "Classic",
            preview: "A clean, traditional resume format with clear sections and professional typography",
        },

        {
            id: "modern",
            name: "Modern",
            preview: "Sleek design with strategic use of color and modern font choices",
        },

        {
            id: "minimal-image",
            name: "Minimal Image",
            preview: "Minimal design with a single image and clean typography",
        },
        {
            id: "minimal",
            name: "Minimal",
            preview: "Ultra clean design that puts your content front and center",
        },
    ]
    return (
        <div className="relative inline-block">

            {/* Toggle Button */}
            <button
                onClick={() => setShowTemp((prev) => !prev)}
                className="text-xs cursor-pointer text-pink-700 bg-pink-50 border border-pink-100 px-3 py-1 rounded-md hover:bg-pink-100/80 transition-all ease-in-out"
            >
                Template
            </button>

            {/* Dropdown */}
            {showTemp && (
                <div className="absolute mt-2 w-80 bg-white border border-gray-200 rounded-md shadow-lg p-2 z-50 space-y-2">

                    {templates.map((temp) => (
                        <button
                            key={temp.id}
                            onClick={() => {
                                setResumeData((prev) => ({ ...prev, template: temp.id }));
                                setActive(temp.id)}}
                            className={`group shadow-sm w-full cursor-pointer text-left border border-pink-50 rounded-md p-3 hover:bg-[#fce3f157] hover:border-[#fce3f157] transition-all ${active==temp.id? 'bg-[#fce3f157]' : '' } ease-in-out duration-500`}
                        >
                            <h1 className={`font-semibold text-gray-800 group-hover:text-pink-700 ${active==temp.id? 'text-pink-700' : '' }`}>
                                {temp.name}
                            </h1>

                            <p className={`text-xs text-gray-500 mt-1 leading-relaxed group-hover:text-pink-700 ${active==temp.id? 'text-pink-700' : '' }`}>
                                {temp.preview}
                            </p>
                        </button>
                    ))}

                </div>
            )}
        </div>
    )
}

export default TemplateSelector