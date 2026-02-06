export default function OnlyPhotosTen({ photo }: { photo: "" }) {
  return (
    <div
    className="cursor-pointer"
    data-aos="flip-left"
    data-aos-duration="1000"
    >
    <img
        src={photo}
        alt=""
        className="transition-transform duration-300 hover:scale-110 w-full"
    />
    </div>
  );
}

