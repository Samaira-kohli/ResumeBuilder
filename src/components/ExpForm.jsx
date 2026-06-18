import React, { useState } from 'react'
import { Plus, Trash2, Sparkles, Calendar } from "lucide-react";
import api from '../../configs/api';
import toast from 'react-hot-toast';

const ExpForm = ({ data, onChange }) => {

    const [isGenerating, setIsGenerating] = useState(-1)
    async function generate(i) {
        try {
            const experience = data[i]
            if (!experience.position || !experience.description) {
                toast.error("Please enter the job title and description first.");
                return;
            }
            setIsGenerating(i)
            const prompt = `enhance this job description - ${experience.description} for the position of ${experience.position}. Make it professional, achievement-oriented, ATS-friendly, and use bullet points.`
            const response = await api.post('/api/ai/enhance-job-desc', { userContent: prompt })
            setExp(i, 'description', response.data.enhancedResponse)
        } catch (error) {
            console.log(error.response?.data || error.message);
        }
        finally {
            setIsGenerating(-1)
        }
    }

    const addExp = () => {
        const newExperience = {
            company: '',
            start_date: '',
            end_date: '',
            position: '',
            description: "",
            is_current: false,
        };

        onChange([...data, newExperience])
    }

    function removeExp(index) {
        const removed = data.filter((_, i) => index !== i)
        onChange(removed)
    }

    function setExp(index, field, value) {
        const updated = [...data] //break Array Of Exp
        //means you're updating one object inside an array without changing the other properties.
        updated[index] = { ...updated[index], [field]: value }
        onChange(updated)
    }

    return (
        <div>
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                        Professional Experience
                    </h2>
                    <p className="text-sm text-gray-600">
                        Add your job experience
                    </p>
                </div>

                {/* AI Button */}
                <button onClick={addExp} className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-pink-50 bg-pink-600 border border-purple-100 rounded-md hover:scale-95 transition cursor-pointer">
                    <span><Plus size={15} /></span>
                    Add Experience
                </button>
            </div>

            {data.length == 0 && (
                <div className=' flex flex-col justify-center items-center py-40 text-gray-600 text-sm'>
                    <p>No work experience added yet !</p>
                    <p>Click "Add Experience" to get started.</p>
                </div>
            )}

            {data.map((exp, i) => (
                <div key={i} className="w-full max-w-2xl border border-slate-200 rounded-lg shadow-xs mt-5 p-5">

                    {/* Header */}
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="font-semibold text-gray-800">Experience #{i + 1}</h2>
                        <button className="text-red-600 hover:text-red-700 cursor-pointer">
                            <Trash2 size={18} onClick={() => removeExp(i)} />
                        </button>
                    </div>

                    {/* Row 1 */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                        <input
                            type="text"
                            name="company"
                            value={exp.company}
                            onChange={(e) => setExp(i, e.target.name, e.target.value)}
                            placeholder="Company Name"
                            className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-pink-200"
                        />

                        <input
                            type="text"
                            name="position"
                            value={exp.position}
                            onChange={(e) => setExp(i, e.target.name, e.target.value)}
                            placeholder="Job Title"
                            className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-pink-200"
                        />
                    </div>

                    {/* Row 2 (Dates) */}
                    <div className="grid grid-cols-2 gap-3 mb-3">
                        <div className="relative">
                            <input
                                type="date"
                                name="start_date"
                                value={exp.start_date}
                                onChange={(e) => setExp(i, e.target.name, e.target.value)}
                                className="border border-slate-200 cursor-pointer rounded-lg pl-2 pr-3 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-pink-200"
                            />
                        </div>

                        <div className="relative">
                            <input
                                type="date"
                                name="end_date"
                                value={exp.end_date}
                                onChange={(e) => setExp(i, e.target.name, e.target.value)}
                                disabled={(exp.is_current)}
                                className="border border-slate-200 rounded-lg cursor-pointer pl-2 pr-3 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-pink-200 disabled:bg-gray-100"
                            />
                        </div>
                    </div>

                    {/* Checkbox */}
                    <label className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                        <input
                            type="checkbox"
                            name="is_current"
                            checked={exp.is_current}
                            onChange={(e) => setExp(i, e.target.name, e.target.checked)}
                        />
                        Currently working here
                    </label>

                    {/* Description */}
                    <div className="mb-3">
                        <div className="flex justify-between items-end mb-2">
                            <label className="text-sm font-medium text-gray-700">
                                Job Description
                            </label>

                            <button disabled={isGenerating === i} onClick={() => generate(i)} className="flex items-center gap-1 text-xs bg-pink-100 text-pink-700 cursor-pointer px-3 py-2 rounded-md hover:bg-pink-200/70">
                                <Sparkles size={14} />
                                {isGenerating !== i ? "Enhance with AI" : "Enhancing..."}
                            </button>
                        </div>

                        <textarea
                            name="description"
                            value={exp.description}
                            onChange={(e) => setExp(i, e.target.name, e.target.value)}
                            placeholder="Describe your key responsibilities and achievements..."
                            rows={4}
                            className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-pink-200"
                        />
                    </div>
                </div>
            ))}

        </div>
    )
}

export default ExpForm
