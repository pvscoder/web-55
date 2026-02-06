
export default function ProjectSeven({
    number = "",
    Description = "",
    
}
) {
  return ( 
    <div className="rounded-2xl  backdrop-blur-2xl " data-aos="flip-up" data-aos-duration="500"> 
        <div className="text-white px-14 py-11">
            <div className="font-black text-[32px]" >
                {number}
            </div>
            <div className="font-light text-2xl">
                {Description}
            </div>
        </div>

    </div>
)}
