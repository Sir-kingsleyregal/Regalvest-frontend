import React from 'react'

const Pagination = () => {
    return (
        <div className="pt-5 border-t px-5 flex gap-y-3 items-center justify-between flex-wrap text-xs">

            <p className='text-dark text-xs font-medium'>
                Page 1 of 10
            </p>

            <div className="flex items-center gap-x-3">

                <button className="btn btn-outline rounded-md py-1 px-2 text-xs font-medium tracking-tighter">Previous</button>

                <button className="btn btn-outline rounded-md py-1 px-2 text-xs font-medium tracking-tighter">Next</button>

            </div>

        </div>
    )
}

export default Pagination