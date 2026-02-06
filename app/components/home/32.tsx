import CountUp from "../ui/CountUp";

interface StatItemProps {
  number: "";
  title: "";
}

export default function PjOne({ number, title }: StatItemProps) {
  return (
        <div data-aos="fade-right" data-aos-duration="1000">
          <div className="font-bold text-[32px]">
            <CountUp
              from={0}
              to={number}
              separator=","
              direction="up"
              duration={1}
              className="count-up-text"
            />{title}
          </div>
          <div className="font-light text-2xl">
            Lorem ipsum <br className="hidden lg:block"/> dolor sit amet 
          </div>
        </div>
  );
}
