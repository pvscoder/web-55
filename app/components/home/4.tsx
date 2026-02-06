export default function ProJects({number, description, photo}: {number:"",description:"", photo:""}) {
  return (
    <div className="w-full mt-17 text-secondary" data-aos="fade-right" data-aos-duration="1000">
        <div className="font-medium text-[40px]  pb-1">
            {number}
        </div>
        <div className="text-2xl pb-6 pt-1">
            {description}
        </div>
        <img src={photo} alt="" className="w-full"  data-aos="flip-up" data-aos-duration="1000" />
    </div>
  )
}

// text-[#a0a0a0] problem