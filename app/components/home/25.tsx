import CountUp from "../ui/CountUp";

interface StatCardProps {
  photo: "";
  number: "";
}

export default function ProOne({ photo, number }: StatCardProps) {
  return (
    <div className="w-[426px]">
      <div className="flex gap-7.5 justify-center items-center bg-[#FFFDFC] rounded-full shadow-sm">
        <div className="h-full  ">
          <img src={photo} alt="stat" className="h-full " />
        </div>
        <div className="flex flex-col gap-4 py-6">
          <div className="font-semibold text-[40px] leading-none">
            <CountUp
              from={0}
              to={number}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
            />
          </div>
          <div className="font-normal text-lg text-gray-700">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </div>
        </div>
      </div>
    </div>
  );
}

        




