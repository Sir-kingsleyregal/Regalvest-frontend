'use client'
import Button from '@/components/ui/buttons/Button'
import React, { useState } from 'react'
import AddCardModal from './AddCardModal'

const LinkCard = () => {

    const [open, setOpen] = useState(false)

    return (
        <>

            <div className="flex-1 w-full flex flex-col min-w-0 break-words bg-white shadow-soft-xl rounded-lg bg-clip-border p-5 tracking-tight">

                <h2 className="text-lg font-medium text-black">
                    No linked card
                </h2>

                <p className='text-xs text-gray-500'>You haven't linked a card to add money</p>

                <Button onClick={() => setOpen(true)} className="btn-primary mt-5">
                    Add card
                </Button>

            </div>

            <AddCardModal open={open} setOpen={setOpen} />

        </>
    )
}

export default LinkCard