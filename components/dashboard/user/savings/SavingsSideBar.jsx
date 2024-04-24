import Slider from '@/components/ui/modals/Slider'
import React from 'react'

const SavingsSideBar = ({ open, setOpen, data }) => {

    const closeDialog = () => {
        setOpen(false)
    }

    let color
    let text
    const bg = data?.bg

    if (bg === '#FFD7F1') {
        color = '#DE4897';
    } else if (bg === '#F1EDFE') {
        color = '#8E48EF'
    } else if (bg === '#EFF5F5') {
        color = '#1BB580'
    } else if (bg === '#E8F6FF') {
        color = '#2193F1'
    } else if (bg === '#42BD53') {
        color = '#FFFFFF'
    }

    return (
        <Slider open={open} setOpen={setOpen} onClose={closeDialog}>

            <div className="py-5 px-7">

                <h2 className="font-semibold sm:text-lg"> {data.title} </h2>

                <div className="border p-5 rounded-lg mt-3 space-y-4" style={{ backgroundColor: bg }}>

                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle opacity="0.4" cx="11.9987" cy="12" r="11.6667" fill={color} />
                        <path d="M13.1654 6.16667C13.1654 6.811 12.643 7.33333 11.9987 7.33333C11.3544 7.33333 10.832 6.811 10.832 6.16667C10.832 5.52233 11.3544 5 11.9987 5C12.643 5 13.1654 5.52233 13.1654 6.16667Z" fill={color} />
                        <path fillRule="evenodd" clipRule="evenodd" d="M9.95703 9.66663C9.95703 9.18338 10.3488 8.79163 10.832 8.79163H11.9987C12.4819 8.79163 12.8737 9.18338 12.8737 9.66663V17.8333C12.8737 18.3165 12.4819 18.7083 11.9987 18.7083C11.5154 18.7083 11.1237 18.3165 11.1237 17.8333V10.5416H10.832C10.3488 10.5416 9.95703 10.1499 9.95703 9.66663Z" fill={color} />
                    </svg>

                    <p className={`text-xs 2xl:text-sm leading-5 `} style={{ color: color }} > {data.desc} </p>

                </div>

            </div>

        </Slider>
    )
}

export default SavingsSideBar