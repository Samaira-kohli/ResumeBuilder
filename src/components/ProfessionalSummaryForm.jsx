import { Sparkles, SparkleIcon } from "lucide-react";
import React, { useState } from "react";
import api from "../../configs/api";

const ProfessionalSummaryForm = ({ data, setResumeData }) => {

    const [isGenerating, setIsGenerating] = useState(false)
    const generate = async () => {
        try {
            setIsGenerating(true);
            const prompt = `Enhance my professional summary ${data.professional_summary}`
            const response = await api.post('/api/ai/enhance-pro-sum', { userContent: prompt })
            console.log(response.data)

            setResumeData(prev => ({ ...prev, professional_summary: response.data.enhancedResponse }));

        } catch (error) {
            console.log(error.response?.data || error.message);
        }
        finally {
            setIsGenerating(false);
        }
    }

    return (
        <div className="w-full bg-white rounded-xl">

            {/* Header */}
            <div className="flex items-start justify-between gap-4">
                <div>
                    <h2 className="text-xl font-semibold text-gray-800">
                        Professional Summary
                    </h2>
                    <p className="text-sm text-gray-600">
                        Add summary for your resume here
                    </p>
                </div>

                {/* AI Button */}
                <button 
                disabled={isGenerating}
                onClick={generate} 
                className="flex items-center gap-1 px-3 py-1.5 text-sm font-medium text-pink-700 bg-pink-50 border border-purple-100 rounded-md hover:bg-pink-100 transition cursor-pointer">
                    <span><Sparkles size={15} /></span>
                    {isGenerating ? "Generating..." : "AI Enhance"}
                </button>
            </div>

            {/* Textarea */}
            <textarea
                value={data.professional_summary}
                onChange={(e) =>
                    setResumeData((prev) => ({
                        ...prev,
                        professional_summary: e.target.value,
                    }))
                }
                placeholder="Write a compelling professional summary that highlights your key strengths and career objectives..."
                className="w-full mt-4 h-32 p-3 text-sm text-gray-700 border border-gray-200 rounded-lg outline-none focus:ring-2 focus:ring-pink-100 resize-none"
            />

            {/* Tip */}

            <div className="flex items-center text-center gap-2 bg-pink-50 text-pink-700  px-3 py-1.5 rounded-lg text-xs">
                Tip: Keep it concise (3–4 sentences) and focus on your most relevant achievements and skills.
            </div>
        </div>
    );
};

export default ProfessionalSummaryForm;