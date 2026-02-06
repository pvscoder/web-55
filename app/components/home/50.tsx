export default function ProjectSFive({
    photos = "",
    Description = "",
    DescriptionTwo = "",
}
) {
  return ( 
    <div className=" bg-cover bg-center w-[236px] rounded-2xl"  data-aos="flip-left" data-aos-duration="1000"
    style={{ backgroundImage: `url(${photos})` }}
    >
        <div className="font-normal text-base px-6 pb-6 pt-44 ">
            {Description } <br className="hidden lg:block"/>  {DescriptionTwo}
        </div>          
        {/* <div className="bg-gradient-to-t from-white via-white/40 to-transparent">

        </div> */}
    </div>

)}
