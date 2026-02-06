export default function ProjectSTwO({
    photos = "",
    title = "",
    number = ""


}
) {
  return ( 
    <div className="text-[#333333] w-[428px]">
        <div className="font-normal text-2xl">{title}</div>
            <div className="pt-2 pb-4 w-full ">
                <img src= {photos} alt="" className="w-[428px] rounded-4xl h-[620px]"/>
            </div>
            <div className="flex gap-6">
            <div className="font-bold text-[64px]">{number}</div>
            <div className="font-normal text-[22px] pr-4">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. imperdiet sed id elementum. Quam vel aliquam sit vulputate.
            </div>
        </div>
    </div>
)}
