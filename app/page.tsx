import Lists from "./components/List";
import Dashboard from "./components/Dashboard";

export default function Home() {
  //My thought process. Whenever we get to the auth section. We can save the last state
  //of the user's view, so when they come back, they see the same rooms, channels, chat, and members. We can fetch those endpoints here and initialize the props for the Lists component.

  const rooms = [1, 2, 3];

  return (
    <main>
      <Dashboard rooms={rooms} />
    </main>
  );
}
