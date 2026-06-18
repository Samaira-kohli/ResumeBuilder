import React from 'react'
import { BriefcaseBusiness, Globe, GlobeIcon, LocationEdit, Mail, MapIcon, MapPin, Phone, User } from 'lucide-react'

const PersonalInfoForm = ({ data, onChange, removeBackground, setRemoveBackground, }) => {

    const handleChange = (field, value) => {
        onChange({ ...data, [field]: value })
    }
    return (
        <div className="space-y-6">

            {/* Heading */}
            <div className='caret-transparent'>
                <h3 className="text-xl font-semibold text-gray-900">
                    Personal Information
                </h3>

                <p className="text-sm text-gray-600">
                    Get started with the personal information
                </p>
            </div>

            {/* Profile Upload */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">

                <label
                    htmlFor="imageUpload"
                    className="cursor-pointer flex justify-center sm:justify-start"
                >
                    {data.image ? (
                        <img
                            src={
                                typeof (data.image) === 'string'
                                    ? data.image
                                    : URL.createObjectURL(data.image)
                            }
                            alt="user-image"
                            className="w-20 h-20 sm:w-24 sm:h-24 rounded-full object-cover ring-4 ring-slate-200 hover:opacity-80 transition"
                        />
                    ) : (
                        <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-slate-100 flex items-center justify-center ring-4 ring-slate-200 hover:bg-slate-200 transition">
                            <User className="w-8 h-8 text-slate-500" />
                        </div>
                    )}
                </label>

                <input
                    id="imageUpload"
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) =>
                        handleChange('image', e.target.files[0])
                    }
                />
 
                 {/* remove bg */}
                {data.image ?
                    (<div className='caret-transparent'>
                        <label className="cursor-pointer">
                            <input onChange={() => setRemoveBackground((prev) => !prev)} checked={removeBackground} type="checkbox" value="" className="sr-only peer" />
                            <div className=" relative w-9 h-5 bg-slate-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-slate-400/0 dark:peer-focus:ring-brand-soft rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-buffer after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand"></div>
                        </label>
                        <p className="select-none text-sm font-medium text-gray-700">Remove Background</p>
                    </div>)
                    : (<div className="text-center sm:text-left">
                        <p className="text-sm font-medium text-gray-700">
                            Upload Profile Photo
                        </p>

                        <p className="text-xs text-gray-500 mt-1">
                            JPG, PNG or WEBP supported
                        </p>
                    </div>)}
            </div>

            {/* Form Fields */}
            <div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                    <div className='flex items-center gap-0.5 pb-1'>
                        <User size={14} color='#333333' strokeWidth={2.8} />
                        <p className='text-sm text-black/80 font-medium'>Full Name <span className='text-red-600'>*</span></p>
                    </div>
                    <input
                        type="text"
                        placeholder="Enter your full name"
                        value={data.full_name || ''}
                        onChange={(e) => handleChange('full_name', e.target.value)}
                        className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:ring-1 focus:ring-pink-300"
                    />
                </div>

                <div>
                    <div className='flex items-center gap-1 pb-1'>
                        <Mail size={14} color='#333333' strokeWidth={2.8} />
                        <p className='text-sm text-black/80 font-medium'>Email <span className='text-red-600'>*</span></p>
                    </div>
                    <input
                        type="email"
                        placeholder="Enter your email address"
                        value={data.email || ''}
                        onChange={(e) => handleChange('email', e.target.value)}
                        className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:ring-1 focus:ring-pink-300"
                    />
                </div>

                <div>
                    <div className='flex items-center gap-0.5 pb-1'>
                        <Phone size={12} color='#333333' strokeWidth={2.8} />
                        <p className='text-sm text-black/80 font-medium'>Phone Number</p>
                    </div>
                    <input
                        type="text"
                        placeholder="Enter your phone number"
                        value={data.phone || ''}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:ring-1 focus:ring-pink-300"
                    />
                </div>

                <div>
                    <div className='flex items-center gap-0.5 pb-1'>
                        <BriefcaseBusiness size={15} color='#333333' strokeWidth={2.8} />
                        <p className='text-sm text-black/80 font-medium'>Job Target</p>
                    </div>
                    <input
                        type="text"
                        placeholder="The role you want"
                        value={data.profession || ''}
                        onChange={(e) => handleChange('profession', e.target.value)}
                        className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:ring-1 focus:ring-pink-300"
                    />
                </div>

                <div>
                    <div className='flex items-center gap-0.5 pb-1'>
                        <Globe size={13} color='#333333' strokeWidth={2.8} />
                        <p className='text-sm text-black/80 font-medium'>Website</p>
                    </div>
                    <input
                        type="url"
                        placeholder="Personal website"
                        value={data.website || ''}
                        onChange={(e) => handleChange('website', e.target.value)}
                        className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:ring-1 focus:ring-pink-300"
                    />
                </div>

                <div>
                    <div className='flex items-center gap-1 pb-1'>
                        <img className='h-3 border-1 border-black/70 ' src='data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2ODAgODUwIiB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIGZpbGw9IiMwMDAwMDAiIHN0eWxlPSJvcGFjaXR5OjE7Ij48cGF0aCAgZD0iTTE2NSA5MHEwIDM1LTIxIDU5dC02MiAyNHEtMzcgMC01OS0yNFQwIDk1cTAtMzUgMjMtNjFUODMgOHQ2MCAyNHQyMiA1OE0wIDc1MGgxNjVWMjE0SDB6bTU2MC01MjhxLTMyIDAtNTcgOHQtNDUgMjF0LTMzIDI3dC0yMSAyN2gtNGwtOS03MEgyNDNxMCAzNCAyIDc0dDIgODZ2MzU1aDE2NVY0NTdxMC0xMiAxLTIydDMtMTlxNC0xMSAxMS0yM3QxNi0yMXQyMi0xNnQyOS02cTQ0IDAgNjQgMzJ0MTkgODN2Mjg1aDE2NVY0NDVxMC01Ny0xNC05OXQtMzgtNzB0LTU4LTQxdC03Mi0xMyIvPjwvc3ZnPg=='/>
                        <p className='text-sm text-black/80 font-medium'>Linkedin</p>
                    </div>
                    <input
                        type="url"
                        placeholder="Linkedin profile"
                        value={data.linkedin || ''}
                        onChange={(e) => handleChange('linkedin', e.target.value)}
                        className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:ring-1 focus:ring-pink-300"
                    />
                </div>
            </div>

            <div>
                <div className='flex items-center gap-0.5 pb-1 mt-4'>
                    <MapPin size={15} color='#333333' strokeWidth={2.8} />
                    <p className='text-sm text-black/80 font-medium'>Location</p>
                </div>
                <input
                    type="text"
                    placeholder="Enter your location"
                    value={data.location || ''}
                    onChange={(e) => handleChange('location', e.target.value)}
                    className="w-full p-3 rounded-lg border border-gray-200 outline-none focus:ring-1 focus:ring-pink-300"
                />
            </div>
            </div>
        </div>
    )
}

export default PersonalInfoForm