import Lists from "./components/List";

export default function Home() {
  //My thought process. Whenever we get to the auth section. We can save the last state
  //of the user's view, so when they come back, they see the same rooms, channels, chat, and members. We can fetch those endpoints here and initialize the props for the Lists component.

  const rooms = [1, 2, 3];
  const channels = [1, 2, 3];
  const chat = [
    "lorem ipsum dolor sit amet",
    "consectetur adipiscing elit",
    "sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
  ];
  const members = [1, 2, 3];

  return (
    <div className=" grid grid-cols-8 h-dvh">
      <div className="bg-gray-900 ">
        <Lists rooms={rooms ?? []} />
      </div>
      <div className="bg-gray-700 col-span-2 ">
        <Lists channels={channels ?? []} />
      </div>
      <div className="col-span-4 bg-gray-800 ">
        <Lists chat={chat ?? []} />
      </div>
      <div className=" bg-gray-950 ">
        <Lists members={members ?? []} />
      </div>
    </div>
  );
}
