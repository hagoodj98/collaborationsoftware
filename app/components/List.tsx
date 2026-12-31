"use client";
import { useState, useEffect } from "react";
import Floatbutton from "./ui/FloatActionButton";
import TextField from "./ui/TextField";
interface ListsProps {
  rooms?: number[];
  channels?: string[];
  chat?: string[];
  members?: string[];
  getRoom?: (room: string) => void;
}

const List = ({ rooms, channels, chat, members, getRoom }: ListsProps) => {
  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    console.log("hellworld");
    const room = e.currentTarget.id;
    if (getRoom) {
      getRoom(room);
    }
  };

  return (
    <div>
      {rooms && (
        <>
          <div className="m-4">
            {rooms?.map((roomNum) => (
              <div className="mb-2" key={roomNum}>
                <Floatbutton
                  id={String(roomNum)}
                  onClick={handleClick}
                  name={`Room ${roomNum}`}
                />
              </div>
            ))}
          </div>
          <Floatbutton name="Add Room" />
        </>
      )}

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

export default List;
