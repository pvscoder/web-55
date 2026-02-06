export default function ProjectSFour({
    number = "",
    Description = "",
}
) {
  return (
    <div className="flex flex-col gap-6"  data-aos="fade-right" data-aos-duration="1000">
        <div className="font-black text-[40px]">
           { number}
        </div>
        <div className="font-normal text-2xl"  data-aos="fade-right" data-aos-duration="1000">
            {Description}
        </div>
    </div>

)}