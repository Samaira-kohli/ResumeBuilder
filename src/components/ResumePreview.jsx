import React from 'react'
import ModernTemplate from './templates/ModernTemplate'
import MinimalTemplate from './templates/MinimalTemplate'
import MinimalImageTemplate from './templates/MinimalImageTemplate'
import ClassicTemplate from './templates/ClassicTemplate'

const ResumePreview = ({data, accent_color, template, classes=''}) => {
    const renderTemplate = () =>{
        switch (template) {
            case "modern":
                return <ModernTemplate data={data} accentColor={accent_color}/>

            case "minimal":
                return <MinimalTemplate data={data} accentColor={accent_color}/>
            
            case "minimal-image":
                return <MinimalImageTemplate data={data} accentColor={accent_color}/>
        
            default:
                return <ClassicTemplate data={data} accentColor={accent_color}/>
        }
    }
  return (
    <div className='bg-gray-100'>
        <div className=''>
            {renderTemplate()}
        </div>
    </div>
  )
}

export default ResumePreview