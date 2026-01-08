import Container from "./Container";

const ListItem = () => {
  return (
    <div className="flex items-center justify-between gap-2 py-2 px-3 border-b-2 border-white w-full ">
      <div className="flex flex-col gap-2">
        <p className="font-play font-bold">12345</p>
        <p className="marquee">
          <span>Dispenser Problem</span>
        </p>
      </div>

      <div className="w-0.5 h-15 bg-white"></div>
      <div className="flex flex-col gap-2 items-end">
        <p className="bg-yellow-400 font-play w-fit px-3 py-1 shadow shadow-black/30 rounded-full text-white marquee">
          <span>Yohannes Mulu</span>
        </p>
        <p className="bg-blue-500 font-play w-fit px-3 py-1 shadow shadow-black/30 rounded-full text-white">
          Pending
        </p>
      </div>
    </div>
  );
};

export default ListItem;
