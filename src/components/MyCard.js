import Link from "next/link";
import React from "react";

function MyCard({ image, title ,id }) {
  return (
    // <Link href={`/events/${id}`} className="card">
    //     <div className="card-image">
    //         <img src={image} alt={title} />
    //     </div>
    //     <div className="card-content">
    //         <h2>{title}</h2>
    //     </div>
    // </Link>
    <Link href={"/detail/" + id}>
          <div className='bg-white m-2 px-6 py-2 rounded-lg  h-[252px] border-gray-200 border-[1px] shadow-lg flex flex-col hover:bg-gray-200 hover:scale-105 transform duration-300 '>
          <img src={image} alt="Event 1" className=" h-[200px] w-[200px] rounded-full  m-auto "/>
          <h2 className="text-xl text-black  m-auto mt-2">{title}</h2>

          </div></Link>
  )
}

export default MyCard;