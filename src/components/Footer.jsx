import React from 'react'

function Footer() {
    return (
        <div className='bg-slate-800 text-white flex flex-col justify-center items-center bottom-0 w-full'>
            <div className='text-2xl text font-bold '>
                <span className='text-green-500'> &lt;</span>
                Pass
                <span className='text-green-500'>OP&gt;</span></div>

            <div className='flex justify-center items-center'>Created with <img className='w-7 mx-2' src="heart.png" alt="" srcset="" /> by Yuvraj</div>
        </div>
    )
}

export default Footer