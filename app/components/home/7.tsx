export default function FeeLings({number, description, photo}: {number:"",description:"", photo:""}) {
  return (
    <div className="w-full mt-17  cursor-pointer" data-aos="fade-right" data-aos-duration="1000">
        <div className="font-medium text-[40px] text-[#a0a0a0] pb-1">
            {number}
        </div>
        <div className="text-[#a0a0a0] text-2xl pb-6 pt-1">
            {description}
        </div>
        <div className="transition-transform duration-300 hover:scale-110">
            <div className="relative w-full h-[402px] rounded-2xl overflow-hidden shadow-md">
                <img src={photo} alt="background" className="absolute inset-0 w-full h-full object-cover" data-aos="zoom-in" data-aos-duration="500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent"></div>
                <div className="absolute bottom-0 p-4 text-black" >
                    <div className="font-bold text-2xl text-lg" data-aos="fade-right" data-aos-duration="1000">Title</div>
                    <div className="font-medium text-base" data-aos="fade-right" data-aos-duration="1000">
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in libero risus.
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

