import React from 'react'
import Badge from '@/components/user/Badge'
import { ArrowUpRightIcon } from '@heroicons/react/24/outline'

const NewsCardTwo = ({ item }) => {
    return (
        <div className="flex flex-col sm:flex-row gap-5">

            <img
                className="rounded shadow-2xl h-44 w-full sm:w-auto sm:max-w-xs shadow-transparent transition-shadow duration-300"
                src="https://ampire.netlify.app/images/blog/blog-cover.webp"
                alt="abstract background"
                loading="lazy"
                width="1556"
                height="778"
            />

            <div className="pt-4 space-y-1.5 tracking-tight flex-1">

                <h4 className="text-xs text-primary font-medium">
                    {item.author} • {item.date}
                </h4>

                <div className="flex items-center justify-between w-full gap-5">
                    <h1 className="text-base font-semibold overflow-hidden line-clamp-1 leading-5">
                        {item.title}
                    </h1>
                    <ArrowUpRightIcon className="min-w-3 h-3 text-black" />
                </div>

                <p className="text-xs text-dark overflow-hidden line-clamp-2">
                    {item.desc}
                </p>

                <div className="flex space-x-2 pt-5">
                    <Badge text="Product" color="product" />
                    <Badge text="Research" color="research" />
                    <Badge text="Frameworks" color="frameworks" />
                </div>

            </div>

        </div>

    )
}

export default NewsCardTwo