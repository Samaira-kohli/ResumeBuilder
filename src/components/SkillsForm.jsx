import React, { useState } from 'react'
import { Plus, X } from 'lucide-react'

const SkillsForm = ({ data, onChange }) => {

    const [newSkill, setNewSkill] = useState('')

    function addSkill() {
        const skill = newSkill.trim()
        if (skill && !data.includes(skill)) {
            onChange([...data, skill])
            setNewSkill('')
        }
    }

    function removeSkill(idx) {
        const rem = data.filter((_, i) => i !== idx)
        onChange(rem)
    }

    function handleKeyPress(e) {
        if (e.key === 'Enter') {
            e.preventDefault()
            addSkill()
        }
    }

    return (
        <div className="space-y-5">

            {/* Header */}
            <div>
                <h2 className="text-xl font-semibold text-gray-800">
                    Skills
                </h2>

                <p className="text-sm text-gray-600">
                    Add your technical and soft skills
                </p>
            </div>

            {/* Input */}
            <div className="flex gap-2">

                <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Add a skill..."
                    className="flex-1 border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-pink-200"
                />

                <button
                    onClick={addSkill}
                    className="flex items-center gap-1 bg-pink-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-pink-700 transition cursor-pointer">
                    <Plus size={16} />Add
                </button>
            </div>

            {/* Skills List */}
            <div className="flex flex-wrap gap-2">

                {data.length > 0 ? (

                    data.map((skill, idx) => (

                        <div
                            key={idx}
                            className="flex items-center gap-2 bg-pink-50 text-pink-700 border border-pink-200 px-3 py-1.5 rounded-full text-sm"
                        >

                            <span>{skill}</span>

                            <button
                                onClick={() => removeSkill(idx)}
                                className="hover:text-red-500 cursor-pointer"
                            >
                                <X size={14} />
                            </button>

                        </div>
                    ))

                ) : (

                    <p className="text-sm text-gray-400">
                        No skills added yet
                    </p>
                )}
            </div>
            <div className="flex items-center text-center gap-2 bg-pink-50 text-pink-700  px-3 py-1.5 rounded-lg text-xs">Tip: Add 8–12 relevant skills that showcase your strengths.
                Include a mix of soft skills like leadership and communication, along with technical skills such as programming languages and tools.
            </div>
        </div>
    )
}

export default SkillsForm