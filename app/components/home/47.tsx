export default function ProOneS({
  title = "",
  BGColor = "",
}) {
  return (
    <div style={{ backgroundColor: BGColor }} data-aos="fade-right" data-aos-duration="500" >
      <div className="px-9 py-12">
        <div className="font-bold text-2xl" data-aos="fade-right" data-aos-duration="1000">
          {title}
        </div>
        <div className="font-light text-lg" data-aos="fade-right" data-aos-duration="1000">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Imperdiet sed id elementum. Quam vel aliquam sit vulputate.
        </div>
      </div>
    </div>
  );
}
