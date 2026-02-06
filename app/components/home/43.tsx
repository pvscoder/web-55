export default function ProjectSOne({
    photos = "",
}
) {
  return ( 
    <div className="flex flex-col gap-2 py-7 px-7 bg-[#FAEFE3] rounded-4xl  text-black"  data-aos="flip-up" data-aos-duration="1000">
        <div>
            <img src={photos} alt="" />
            
        </div>

        <div className="font-medium text-xl">
            Title
        </div>
        <div className="font-light text-base">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </div>
    </div>
)}
