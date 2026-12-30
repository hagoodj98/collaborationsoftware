"use client";
import Floatbutton from "./ui/FloatActionButton";

interface ListsProps {
  rooms?: number[];
  channels?: number[];
  chat?: number[];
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
        <>
          <div className="m-4">
            {channels?.map((channel) => (
              <div className="mb-2" key={channel}>
                <Floatbutton name={`Channel ${channel}`} />
              </div>
            ))}
          </div>
          <Floatbutton name="Add Channel" />
        </>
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
          <Floatbutton name="Add Chat" />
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
