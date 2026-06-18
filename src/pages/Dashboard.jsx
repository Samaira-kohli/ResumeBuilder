import { FilePenLineIcon, LoaderCircleIcon, PencilIcon, Plus, TrashIcon, UploadCloud, UploadCloudIcon, XIcon, } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyResumeData } from "../assets/assets";
import { useSelector } from "react-redux";
import api from "../../configs/api";
import toast from "react-hot-toast";

const Dashboard = () => {

  const { user } = useSelector(state => state.auth)

  const [allResumes, setAllResumes] = useState([]); //load prev resumes
  const [showCreateResume, setShowCreateResume] = useState(false); //toggle button
  const [showUploadResume, setShowUploadResume] = useState(false); //toggle button
  const [title, setTitle] = useState("");
  const [resume, setResume] = useState(null); //for uploaded resume
  const [editResumeTitle, setEditResumeTitle] = useState(""); //editing resume title

  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const loadAllResumes = async () => {
    // setAllResumes(dummyResumeData);
    try {
      const { data } = await api.get('/api/users/resumes')
      console.log("FULL RESPONSE:", data);
      console.log("DATA:", data.data);
      setAllResumes(data.resumes)
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  };

  async function createResume(e) {
    try {
      e.preventDefault()
      const { data } = await api.post('/api/resumes/create', { title })
      setAllResumes([...allResumes, data.resume])
      setTitle('')
      setShowCreateResume(false)
      navigate(`/app/builder/${data.resume._id}`)
    }
    catch (error) {
      toast.error(error?.response?.data?.message || error.message)
    }
  }

  async function uploadResume(e) {
    e.stopPropagation()
    navigate('/app/builder/2')
  }

  async function editTitle(e) {
    e.preventDefault()
    try {
      const {data} = await api.put(`/api/resumes/update`, {resumeData: {title: title}, resumeId: editResumeTitle})
      setAllResumes(allResumes.map(resume => resume._id === editResumeTitle ? {...resume, title: title} : resume ))
      setTitle('')
      setEditResumeTitle('')
      toast.success(data.message)

    } catch (error) {
      toast.error(error.response?.data?.message || error.message)
    }
  }

  async function deleteResume(id) {
    const confirm = window.confirm('are you sure sir????')
    try {
      if (confirm) {
        const {data} = await api.delete(`/api/resumes/delete/${id}`)
        setAllResumes((prev) => (prev.filter((resume) => (resume._id !== id))))
        toast.success(data.message)
      }
    } catch (error) {
        toast.error(error.response?.data?.message || error.message)
    }
  }

  useEffect(() => {
    loadAllResumes();
  }, []);

  return (
    <div className="bg-[#FAFAFA] h-screen">
      <div className="max-w-7xl mx-auto px-4 py-8">

        {/* Heading */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-zinc-900">
            My Resumes
          </h1>
          <p className="text-zinc-500 mt-1">
            Create, edit and manage your resumes.
          </p>
        </div>

        {/* create and upload resumes */}
        <div className="flex gap-4 ">
          <button
            onClick={() => setShowCreateResume(true)}
            className="w-full bg-white shadow-md sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-50 group hover:border-[#E60067] transition-all duration-300 cursor-pointer"
          >
            <Plus className="size-11 transition-all duration-300 p-2.5 bg-[#E60067] text-white rounded-full" />
            <p className="text-sm group-hover:text-[#E60067] transition-all duration-300">
              Create Resume
            </p>
          </button>

          <button
            onClick={() => setShowUploadResume(true)}
            className="w-full bg-white shadow-md sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 text-slate-600 border border-dashed border-slate-50 group hover:border-[#E60067] transition-all duration-300 cursor-pointer"
          >
            <UploadCloudIcon className="size-11 transition-all duration-300 p-2.5 bg-[#e6006817] text-[#E60067] rounded-full" />
            <p className="text-sm group-hover:text-[#E60067] transition-all duration-300">
              Upload Existing
            </p>
          </button>
        </div>

        <hr className="border-[#e6006829] my-6 sm:w-[305px]" />

        {/* map all resume */}
        <div className="flex flex-wrap gap-4">
          {allResumes.map((resume, index) => {
            return (
              <button
                key={index}
                onClick={() => navigate(`/app/builder/${resume._id}`)}
                className="relative shadow-md w-full sm:max-w-36 h-48 flex flex-col items-center justify-center rounded-lg gap-2 bg-white group hover:shadow-lg transition-all duration-300 cursor-pointer"
              >
                <FilePenLineIcon
                  className="size-11 group-hover:scale-105 transition-all text-[#E60067] bg-[#f72d8817] rounded-full p-2"
                />

                <div className="group-hover:scale-105 transition-all">
                  <p className="text-[#E60067] text-sm font-medium  px-2 text-center">
                    {resume.title}
                  </p>

                  <p className="text-[11px] text-slate-400 group-hover:text-slate-500 transition-all duration-300 px-2 text-center">
                    Updated - {new Date(resume.updatedAt).toLocaleDateString()}
                  </p>
                </div>

                <div
                  onClick={(e) => e.stopPropagation()}
                  className="absolute top-1 right-1 group-hover:flex items-center hidden"
                >
                  <TrashIcon
                    onClick={() => deleteResume(resume._id)}
                    className="size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors"
                  />
                  <PencilIcon
                    onClick={() => {
                      setEditResumeTitle(resume._id);
                      setTitle(resume.title);
                    }}
                    className="size-7 p-1.5 hover:bg-white/50 rounded text-slate-700 transition-colors"
                  />
                </div>
              </button>
            );
          })}
        </div>

        {showCreateResume && (
          <div onClick={() => setShowCreateResume(false)} className="bg-black/10 backdrop-blur-xs inset-0 absolute flex justify-center items-center">
            <form onClick={(e) => e.stopPropagation()} onSubmit={createResume} className="bg-white shadow-xl flex flex-col rounded-xl p-10 gap-3 w-[25%]">
              <XIcon onClick={() => { setShowCreateResume(false); setTitle('') }} className="absolute left-[59.6%] top-[37%] cursor-pointer" />
              <h2 className="text-xl">Create a Resume</h2>
              <input onChange={(e) => setTitle(e.target.value)} value={title} type="text" placeholder="Enter Resume Title" required className=" p-3 rounded-lg outline-1 outline-gray-200 " />
              <button className="bg-[#E60067] text-white p-3 rounded-lg cursor-pointer">Create</button>
            </form>
          </div>
        )}

        {showUploadResume && (
          <div
            onClick={() => setShowUploadResume(false)}
            className="bg-black/10 backdrop-blur-xs inset-0 absolute flex justify-center items-center"
          >
            <form
              onClick={(e) => e.stopPropagation()}
              onSubmit={uploadResume}
              className="bg-white shadow-xl flex flex-col rounded-xl p-10 gap-3 w-[25%] relative"
            >
              <XIcon
                onClick={() => {
                  setShowUploadResume(false);
                  setTitle("");
                  setResume(null);
                }}
                className="absolute right-3 top-3 cursor-pointer"
              />

              <h2 className="text-xl">Upload Resume</h2>

              <input
                onChange={(e) => setTitle(e.target.value)}
                value={title}
                type="text"
                placeholder="Enter Resume Title"
                required
                className="p-3 rounded-lg outline-1 outline-gray-200"
              />

              {/* File Upload */}
              <div>
                <input
                  type="file"
                  id="inputFile"
                  className="hidden"
                  accept=".pdf"
                  onChange={(e) => setResume(e.target.files[0])}
                />

                <label htmlFor="inputFile">
                  <div className="outline-1 rounded-lg outline-gray-200 h-35 flex flex-col justify-center items-center cursor-pointer">
                    <UploadCloud color="#E60067" />

                    {resume ? (
                      <p className="mt-2">{resume.name}</p>
                    ) : (
                      <p className="mt-2">Select Resume</p>
                    )}
                  </div>
                </label>
              </div>

              <button className="bg-[#E60067] text-white p-3 rounded-lg cursor-pointer hover:bg-black/90">
                Upload
              </button>
            </form>
          </div>
        )}

        {editResumeTitle && (
          <div onClick={() => { setEditResumeTitle(''); setTitle('') }} className="bg-black/10 backdrop-blur-xs inset-0 absolute flex justify-center items-center">
            <form onClick={(e) => e.stopPropagation()} onSubmit={editTitle} className="bg-white shadow-xl flex flex-col rounded-xl p-10 gap-3 w-[25%]">
              <XIcon onClick={() => { setEditResumeTitle(''); setTitle('') }} className="absolute left-[59.6%] top-[37%] cursor-pointer" />
              <h2 className="text-xl">Edit Resume Title</h2>
              <input onChange={(e) => setTitle(e.target.value)} value={title} type="text" placeholder="Enter Resume Title" required className=" p-3 rounded-lg outline-1 outline-gray-200 " />
              <button className="bg-[#E60067] text-white p-3 rounded-lg cursor-pointer">Update</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;