import React from 'react'

const Title = ({title, description}) => {
  return (
    <div className='flex flex-col justify-center gap-5 items-center pb-15'>
        <h2 className='text-xl  font-bold md:text-5xl'>{title}</h2>
        <p className=' max-w-[640px] text-black/70 text-center'>{description}</p>
    </div>
  )
}

export default Title

