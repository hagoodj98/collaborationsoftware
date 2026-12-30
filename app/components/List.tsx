"use client";
import Floatbutton from "./ui/FloatActionButton";
import TextField from "./ui/TextField";
interface ListsProps {
  rooms?: number[];
  channels?: number[];
  chat?: string[];
  members?: number[];
}

const Lists = ({ rooms, channels, chat, members }: ListsProps) => {
  return (
    <div>
      {rooms && <h2>Rooms</h2>}
      {rooms && (
        <>
          <div className="m-4">
            {rooms?.map((room) => (
              <div className="mb-2" key={room}>
                <Floatbutton name={`Room ${room}`} />
              </div>
            ))}
          </div>
          <Floatbutton name="Add Room" />
        </>
      )}

      {channels && <h2>Channels</h2>}
      {channels && (
        <div>
          <div className="m-4">
            {channels?.map((channel) => (
              <div className="mb-2" key={channel}>
                <Floatbutton name={`Channel ${channel}`} />
              </div>
            ))}
          </div>
          <Floatbutton name="Add Channel" />
          <div className="mt-80 flex">
            {/* fix positioning */}
            <h1 className="text-xl font-bold">UserName</h1>
            <button className="bg-blue-500 text-white px-4 py-2 rounded">
              settings?
            </button>
          </div>
        </div>
      )}

      {chat && <h2>Chat</h2>}
      {chat && (
        <>
          <div className="m-4">
            {chat?.map((c) => (
              <div className="mb-2" key={c}>
                <Floatbutton name={`Chat ${c}`} />
              </div>
            ))}
          </div>
          <div className="m-4">
            <TextField label="New Chat" value="" onChange={() => {}} />
          </div>
        </>
      )}
      {members && <h2>Members</h2>}
      {members && (
        <>
          <div className="m-4">
            {members?.map((member) => (
              <div className="mb-2" key={member}>
                <Floatbutton name={`Member ${member}`} />
              </div>
            ))}
          </div>
          <Floatbutton name="Add Member" />
        </>
      )}
    </div>
  );
};

export default Lists;
