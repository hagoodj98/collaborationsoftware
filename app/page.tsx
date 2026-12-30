import Image from "next/image";

import Lists from "./components/List";

export default function Home() {
  return (
    <div className="border-2 grid grid-cols-8  h-dvh">
      <div className="bg-gray-900 ">
        <Lists rooms={[1, 2, 3]} />
      </div>
      <div className="bg-gray-700 col-span-2 ">
        <Lists channels={[1, 2, 3]} />
      </div>
      <div className="col-span-4 bg-gray-300 ">
        <Lists chat={[1, 2, 3]} />
      </div>
      <div className=" bg-gray-950 ">
        <Lists members={[1, 2, 3]} />
      </div>
    </div>
  );
}
