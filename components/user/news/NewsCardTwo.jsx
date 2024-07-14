import React from 'react'

const NewsCardTwo = ({ item }) => {
    return (
        <div className="flex flex-col sm:flex-row">

            <div className="space-y-1.5 tracking-tight">

                <h4 className="text-xs text-primary font-medium"> {item.author} • {item.date} </h4>

                <h1 className="text-base font-semibold overflow-hidden line-clamp-2 leading-6">
                    {item.title}
                </h1>

                <p className="text-xs text-dark overflow-hidden line-clamp-3"> {item.desc} </p>

            </div>

        </div>

    )
}

export default NewsCardTwo