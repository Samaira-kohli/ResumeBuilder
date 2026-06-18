import React from 'react'
import { Plus, Trash2, Sparkles, Calendar } from "lucide-react";


const ProjectForm = ({ data, onChange }) => {

    const addProject = () =>{
        const newProject = {
            name: '',
            description: '',
            type: '',
        };

        onChange([...data, newProject])
    }

    function removeProject(index){
        const removed = data.filter((_ , i)=> index!==i)
        onChange(removed)
    }

    function setProject(index, field, value){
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
                        Project
                    </h2>
                    <p className="text-sm text-gray-600">
                        Add your Projects here
                    </p>
                </div>

                <button onClick={addProject} className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-pink-50 bg-pink-600 rounded-md hover:scale-95 transition cursor-pointer">
                    <span><Plus size={15} /></span>
                    Add Project
                </button>
            </div>

            {data.length==0 && (
                <div className=' flex flex-col justify-center items-center py-40 text-gray-600 text-sm'>
                    <p>No project added yet !</p>
                    <p>Click "Add Project" to get started.</p>
                </div>
            )}

            {data.map((Project,i)=>(
                <div key={i} className="w-full max-w-2xl bg-white border border-slate-200 rounded-lg shadow-xs mt-5 p-5">

                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                    <h2 className="font-semibold text-gray-800">Project #{i+1}</h2>
                    <button className="text-red-600 hover:text-red-700 cursor-pointer">
                        <Trash2 size={18} onClick={()=>removeProject(i)}/>
                    </button>
                </div>

                <div className="grid grid-cols-1 gap-3 mb-3">
                    <input
                        type="text"
                        name="name"
                        value={Project.name}
                        onChange={(e)=>setProject(i, e.target.name, e.target.value)}
                        placeholder="Project Name"
                        className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-pink-200"
                    />

                    <input
                        type="text"
                        name="type"
                        value={Project.type}
                        onChange={(e)=>setProject(i, e.target.name, e.target.value)}
                        placeholder="Project type"
                        className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-pink-200"
                    />

                    <input
                        type="text"
                        name="description"
                        value={Project.description}
                        onChange={(e)=>setProject(i, e.target.name, e.target.value)}
                        placeholder="Describe your project"
                        className="border border-slate-200 rounded-lg px-3 py-2 text-sm outline-none focus:ring-1 focus:ring-pink-200"
                    />
                </div>

            </div>
            ))}

        </div>
    )
}

export default ProjectForm