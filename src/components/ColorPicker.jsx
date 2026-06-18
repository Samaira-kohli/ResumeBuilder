import React, { useEffect, useState } from "react";

const ColorPicker = ({ setResumeData, data }) => {

    const [showColors, setShowColors] = useState(false);

    const colors = [
        { name: "Pink", value: "#ec4899" },
        { name: "Rose", value: "#f43f5e" },
        { name: "Red", value: "#ef4444" },
        { name: "Orange", value: "#f97316" },
        { name: "Amber", value: "#f59e0b" },
        { name: "Yellow", value: "#eab308" },
        { name: "Lime", value: "#84cc16" },
        { name: "Green", value: "#22c55e" },
        { name: "Emerald", value: "#10b981" },
        { name: "Teal", value: "#14b8a6" },
        { name: "Cyan", value: "#06b6d4" },
        { name: "Blue", value: "#3b82f6" },
        { name: "Indigo", value: "#6366f1" },
        { name: "Violet", value: "#8b5cf6" },
        { name: "Purple", value: "#a855f7" },
        { name: "Fuchsia", value: "#d946ef" },
        { name: "Slate", value: "#64748b" },
        { name: "Black", value: "#111827" },
        { name: "White", value: "#fff" },
        { name: "Cream", value: "#F3F2E8" },
    ];

    const [activeColor, setActiveColor] = useState(data?.accent_color || "#22c55e");

    useEffect(() => {
        if (data?.accent_color) {
            setActiveColor(data.accent_color);
        }
    }, [data?.accent_color]);

    return (
        <div className="relative inline-block">

            {/* Toggle Button */}
            <button
                onClick={() => setShowColors((prev) => !prev)}
                className="px-3 py-1 border border-blue-100 rounded-md bg-pink-600 text-xs font-medium  hover:scale-95 text-white transition-all cursor-pointer"
            >
                Customize
            </button>

            {/* Palette */}
            {showColors && (
                <div className="absolute mt-1  bg-white p-4 rounded-xl shadow-lg border border-gray-100 flex items-center justify-center gap-4 z-50 flex-wrap md:w-[350%] w-40">

                    {colors.map((color, index) => (
                        <button
                            key={index}
                            onClick={(e) => {
                                setActiveColor(color.value);
                                setResumeData((prev) => ({ ...prev, accent_color: color.value }))
                            }}
                            className="flex flex-col items-center gap-1 group cursor-pointer"
                            value={color.name}
                        >

                            {/* Circle */}
                            <div
                                className={`md:w-9 border-1 md:h-9 w-6 h-6 rounded-full transition-all duration-200
                                    
                                    ${activeColor === color.value
                                        ? "border-slate-600  scale-105"
                                        : "group-hover:scale-105 border-slate-200"
                                    }
                                `}
                                style={{ backgroundColor: color.value }}
                            />

                            {/* Name */}
                            <span className="text-xs text-gray-600 font-medium">
                                {color.name}
                            </span>

                        </button>
                    ))}

                </div>
            )}
        </div>
    );
};

export default ColorPicker;