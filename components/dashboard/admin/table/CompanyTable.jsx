import React from 'react'

const CompanyTable = ({ datas }) => {
  return (
    <div className="mx-auto">
      <div className="flex flex-col">
        <div className="-m-1.5 overflow-x-auto scrollbar-thin">
          <div className="p-1.5 min-w-full inline-block align-middle">
            <table className="min-w-full divide-y divide-gray-200">

              <thead className="bg-stone-50 rounded-tl-lg rounded-tr-lg">
                <tr>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        S/N
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        Name
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        Phone
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        Email
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        Whatsapp
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        Facebook
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        Twitter
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        LinkedIn
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        Telegram
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        Thread
                      </span>
                    </div>
                  </th>

                  <th
                    scope="col"
                    className="px-6 py-3 text-left whitespace-nowrap"
                  >
                    <div className="flex items-center gap-x-2">
                      <span className="text-xs font-normal tracking-wide text-[#A3AED0]">
                        Instagram
                      </span>
                    </div>
                  </th>

                </tr>
              </thead>

              <tbody className="divide-y divide-gray-200">
                {datas.map((data, index) => (
                  <tr key={data.id}>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue">
                          {index + 1}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.name}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.phone}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.email}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.whatsapp}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.facebook}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.twitter}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.linkedin}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.telegram}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.thread}
                        </span>
                      </div>
                    </td>

                    <td className="px-6 py-3 whitespace-nowrap">
                      <div className="">
                        <span className="block text-xs font-medium text-blue truncate w-72">
                          {data.instagram}
                        </span>
                      </div>
                    </td>

                    {/* <td className="px-6 py-3 whitespace-nowrap">

                      <div className="flex items-center gap-x-3">

                        <EyeIcon onClick={() => hanldeVlewModal(faq)} className="w-5 h-5 text-blue cursor-pointer" />

                        <PencilSquareIcon onClick={() => hanldeEditModal(faq)} className="w-5 h-5 text-blue cursor-pointer" />

                        <TrashIcon onClick={() => deletefaq(faq?.id)} className="w-5 h-5 text-blue cursor-pointer" />

                      </div>

                    </td> */}

                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CompanyTable