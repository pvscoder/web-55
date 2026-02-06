import { div } from "motion/react-client";
import CountUp from "../ui/CountUp";

interface ProjectSProps {
  title: "";
  number: number;
}

export default function ProjectSThree ({ number, title }: ProjectSProps) {
  return (
    <div>
      <div className="flex justify-left ">
        <div className="font-semibold text-2xl border-b-4 pb-4 flex gap-1" data-aos="fade-right" data-aos-duration="1000">
          <CountUp
            from={0}
            to={number}
            separator=","
            direction="up"
            duration={1}
            className="count-up-text"
          />
          {title}
        </div>
      </div>
      <div className="font-normal text-[#363830] pt-4" data-aos="fade-right" data-aos-duration="1000">
        Lorem ipsum dolor sit amet
      </div>
    </div>
  );
}
