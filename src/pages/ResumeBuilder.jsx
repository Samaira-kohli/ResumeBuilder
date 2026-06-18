import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { dummyResumeData } from '../assets/assets'
import { Briefcase, ChevronLeft, ChevronRight, Download, FileText, FoldersIcon, GraduationCap, Sparkles, User } from 'lucide-react'
import PersonalInfo from '../components/PersonalInfo'
import ResumePreview from '../components/ResumePreview'
import TemplateSelector from '../components/TemplateSelector'
import ColorPicker from '../components/ColorPicker'
import ProfessionalSummary from '../components/ProfessionalSummaryForm'
import ExpForm from '../components/ExpForm'
import EducationForm from '../components/EducationForm'
import ProjectForm from '../components/ProjectForm'
import SkillsForm from '../components/SkillsForm'
import api from '../../configs/api'
import toast from 'react-hot-toast'

const ResumeBuilder = () => {
  const navigate = useNavigate()
  const { resumeId } = useParams()
  const [resumeData, setResumeData] = useState({
    _id: '',
    title: '',
    project: [],
    experience: [],
    professional_summary: '',
    skills: [],
    personal_info: {},
    education: [],
    template: 'classic',
    accent_color: '#F79DC1',
    public: false,
  })

  async function loadExistingResume() {
    try {
      const { data } = await api.get(`/api/resumes/get/${resumeId}`)
      if (data.resume) {
        setResumeData(data.resume)
        document.title = data.resume.title
      }
    } catch (error) {
      console.log(error.message)
    }
  }

  useEffect(() => {
    loadExistingResume()
  }, [])

  async function saveResume() {
    try {
      const copyResumeData = structuredClone(resumeData)
      if (typeof resumeData.personal_info.image === 'object') {
        delete copyResumeData.personal_info.image
      }

      const formData = new FormData()
      formData.append('resumeId', resumeId)
      formData.append('resumeData', JSON.stringify(copyResumeData))
      removebg && formData.append('removeBackground', 'yes')

      if (typeof resumeData.personal_info.image === 'object') {
        formData.append('image', resumeData.personal_info.image)
      }

      const { data } = await api.put('/api/resumes/update', formData)
      setResumeData(data.resume)
    } catch (error) {
      console.log(error.response?.data || error);
      throw error; // important for toast.promise
    }
  }

  const [sectionIndex, setSectionIndex] = useState(0)
  const [removebg, setRemovebg] = useState(0)

  const sections = [
    { id: 'personal', name: 'Personal Info', icon: User },
    { id: 'summary', name: 'Summary', icon: FileText },
    { id: 'experience', name: 'Experience', icon: Briefcase },
    { id: 'education', name: 'Education', icon: GraduationCap },
    { id: 'project', name: 'Project', icon: FoldersIcon },
    { id: 'skills', name: 'Skills', icon: Sparkles },
  ]

  const activeSection = sections[sectionIndex]

  return (
    <div className='bg-[#FAFAFA] min-h-fit h-screen'>
      {/* back button */}
      <div className='flex justify-between items-end text-black text-sm font-medium md:px-20 py-5'>
        <p onClick={() => navigate('/app')} className='cursor-pointer items-center caret-transparent flex'><ChevronLeft size={18} />Back to Dashboard</p>
        <button
          onClick={() => (window.print())}
          className='flex justify-center items-center border border-[#e6006840] cursor-pointer px-3 py-1 text-[#E60067] gap-1 rounded-lg bg-pink-100'>
          <Download size={15} /> Download</button>
      </div>

      {/* 2 panels */}
      <div className='max-w-8xl mx-auto px-3 md:px-20 pb-8'>
        <div className='grid lg:grid-cols-12 gap-8'>
          {/* left-panel */}
          <div className='relative rounded-lg overflow-hidden h-fit shadow-sm lg:col-span-5'>
            <div className='bg-white rounded-lg relative p-6 pt-1'>

              {/* progress bar using activeSectionIndex */}
              <hr className="absolute top-0 left-0 right-0 border-2 border-gray-200" />
              <hr style={{ width: `${((sectionIndex + 1) / sections.length) * 100}%` }} className="absolute top-0 left-0 h-1 bg-gradient-to-r from-pink-200 to-pink-300 border-none transition-all duration-2000" />

              {/* section navigation */}
              <div className='flex justify-between py-2 items-center mb-6 border-b-1 border-black/10'>
                <div className='flex gap-3'>
                  <TemplateSelector setResumeData={setResumeData} data={resumeData} />
                  <ColorPicker setResumeData={setResumeData} data={resumeData} />
                </div>
                <div className='flex items-center gap-5'>
                  {sectionIndex !== 0 && (
                    <button onClick={() => setSectionIndex((prev) => Math.max(prev - 1, 0))} className='flex py-2 cursor-pointer items-center justify-center font-medium text-black text-sm transition-all'>
                      <ChevronLeft size={19} />Prev
                    </button>
                  )}
                  <button onClick={() => setSectionIndex((prev) => Math.min(prev + 1, sections.length - 1))} disabled={sectionIndex == sections.length - 1} className={`${sectionIndex == sections.length - 1 ? 'opacity-50' : ''} flex py-2 cursor-pointer items-center justify-center text-black font-medium transition-all text-sm `}>
                    Next<ChevronRight size={19} />
                  </button>
                </div>
              </div>

              {/* form content */}
              <div>
                {activeSection.id === 'personal' && (
                  <PersonalInfo data={resumeData.personal_info} onChange={(data) => setResumeData((prev) => ({ ...prev, personal_info: data }))} removeBackground={removebg} setRemoveBackground={setRemovebg} />
                )}

                {activeSection.id === 'summary' && (
                  <ProfessionalSummary data={resumeData} setResumeData={setResumeData} />
                )}

                {activeSection.id === 'experience' && (
                  <ExpForm data={resumeData.experience} onChange={(data) => setResumeData((prev) => ({ ...prev, experience: data }))} />
                )}

                {activeSection.id === 'education' && (
                  <EducationForm data={resumeData.education} onChange={(data) => setResumeData((prev) => ({ ...prev, education: data }))} />
                )}

                {activeSection.id === 'project' && (
                  <ProjectForm data={resumeData.project} onChange={(data) => setResumeData((prev) => ({ ...prev, project: data }))} />
                )}

                {activeSection.id === 'skills' && (
                  <SkillsForm data={resumeData.skills} onChange={(data) => setResumeData((prev) => ({ ...prev, skills: data }))} />
                )}
              </div>
              <button
                onClick={()=>(toast.promise(
                  saveResume(),
                  {
                    loading: 'Saving...',
                    success: 'Resume Saved',
                    error: 'Failed to Save'
                  }
                ))}
                className="px-3 py-1.5 rounded-md bg-pink-600 mt-5 text-sm font-medium  hover:scale-95 text-white transition-all cursor-pointer">
                Save changes
              </button>
            </div>
          </div>

          {/* right-panel */}
          <div className='print-area shadow-sm bg-white lg:col-span-7 rounded-lg overflow-hidden'>
            <ResumePreview data={resumeData} template={resumeData.template} accent_color={resumeData.accent_color} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder