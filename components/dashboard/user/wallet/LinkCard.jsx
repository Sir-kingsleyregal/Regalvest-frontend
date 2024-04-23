import Button from '@/components/ui/buttons/Button'
import React from 'react'

const LinkCard = () => {
    return (
        <div className="flex-1 w-full flex flex-col min-w-0 break-words bg-white shadow-soft-xl rounded-lg bg-clip-border p-5 tracking-tight">

            <h2 className="text-lg font-medium text-black">
                No linked card
            </h2>

            <p className='text-xs text-gray-500'>You haven't linked a card to add money</p>

            <Button className="btn-primary mt-5">
                Add card
            </Button>

        </div>
    )
}

export default LinkCard