import React from 'react'
import { Plus, Trash2, Sparkles, Calendar } from "lucide-react";

const EducationForm = ({ data, onChange }) => {

    const addEducation = () =>{
        const newEducation = {
            institution: '',
            degree: '',
            graduation_date: '',
            gpa: ''
        };

        onChange([...data, newEducation])
    }

    function removeEducation(index){
        const removed = data.filter((_ , i)=> index!==i)
        onChange(removed)
    }

    function setEducation(index, field, value){
        const updated= [...data] //break Array Of Exp
        updated[index] = {...updated[index], [field]:value}
        onChange(updated)
    }

    return (
        <div>
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                        Education
                    </h2>
                    <p className="text-sm text-gray-600">
                        Add your education
                    </p>
                </div>

                <button onClick={addEducation} className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-pink-50 bg-pink-600  rounded-md hover:scale-95 transition cursor-pointer">
                    <span><Plus size={15} /></span>
                    Add Education
                </button>
            </div>

            {data.length==0 && (
                <div className=' flex flex-col justify-center items-center py-40 text-gray-600 text-sm'>
                    <p>No education added yet !</p>
                    <p>Click "Add Education" to get started.</p>
                </div>
            )}

            {data.map((newEducation,i)=>(
                <div key={i} className="w-full max-w-2xl bg-white border border-slate-200 rounded-lg shadow-xs mt-5 p-5">

                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-semibold text-gray-800">Education #{i+1}</h2>
                    <button className="text-red-600 hover:text-red-700 cursor-pointer">
                        <Trash2 size={18} onClick={()=>removeEducation(i)}/>
                    </button>
                </div>

                {/* Row 1 */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                    <input
                        type="text"
                        name="institution"
                        value={newEducation.institution}
                        onChange={(e)=>setEducation(i, e.target.name, e.target.value)}
                        placeholder="Institution Name"
                        className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-pink-200"
                    />

                    <input
                        type="text"
                        name="degree"
                        value={newEducation.degree}
                        onChange={(e)=>setEducation(i, e.target.name, e.target.value)}
                        placeholder="Degree (e.g., Bachelor's, Master's)"
                        className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-pink-200"
                    />
                </div>

                {/* Row 2 (Dates) */}
                <div className="grid grid-cols-2 gap-3 mb-3">
                    <div className="relative">
                        <input
                            type="date"
                            name="graduation_date"
                            value={newEducation.graduation_date}
                            onChange={(e)=>setEducation(i, e.target.name, e.target.value)}
                            className="border border-slate-200 cursor-pointer rounded-lg pl-2 pr-3 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-pink-200"
                        />
                    </div>

                    <div className="relative">
                        <input
                            type="number"
                            name="gpa"
                            value={newEducation.gpa}
                            placeholder='Percentage'
                            onChange={(e)=>setEducation(i, e.target.name, e.target.value)}
                            className="border border-slate-200 rounded-lg cursor-pointer pl-2 pr-3 py-2 text-sm w-full outline-none focus:ring-1 focus:ring-pink-200 disabled:bg-gray-100"
                        />
                    </div>
                </div>
            </div>
            ))}

        </div>
    )
}

export default EducationForm