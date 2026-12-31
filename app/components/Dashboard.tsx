"use client";
import React, { useRef } from "react";
import List from "./List";
import { useState, useEffect } from "react";

const Dashboard = ({ rooms }: { rooms: number[] }) => {
  const [roomSelected, setRoomSelected] = useState<string>();
  const [channels, setChannels] = useState<string[]>();
  const [chat, setChat] = useState<string[]>();
  const [members, setMembers] = useState<string[]>();
  const currentRoom = useRef<string>(null);
  useEffect(() => {
    //fetch data for the selected room here
    /**
     * simulate fetching data for the selected room
     */
    const fetchRoomData = (roomId: string) => {
      const roomMap = new Map();
      roomMap.set("1", {
        channels: ["Channel 1", "Channel 2", "Channel 3"],
        chat: [
          "lorem ipsum dolor sit amet",
          "consectetur adipiscing elit",
          "sed do eiusmod tempor incididunt ut labore et dolore magna aliqua",
        ],
        members: ["John", "Billy", "Alice"],
      });
      roomMap.set("2", {
        channels: ["Channel 23", "Channel 12", "Channel 33"],
        chat: [
          "lorem ipsum dolor sit ",
          "consectetur adipiscing ",
          "sed do eiusmod tempor incididunt ut labore et dolorea",
        ],
        members: ["Jane", "Tom", "Jerry"],
      });
      roomMap.set("3", {
        channels: ["Channel 11", "Channel 22", "Channel 43"],
        chat: [
          "lorem ipsum dolor ",
          "consectetur ",
          "sed do eiusmod tempor incididunt ut labore et ",
        ],
        members: ["Alice", "Bob", "Charlie"],
      });
      if (roomSelected) {
        const roomData = roomMap.get(roomSelected);
        if (roomData) {
          // Update the state with the fetched data for the selected room
          // Assuming you have state variables for channels, chat, and members
          setChannels(roomData.channels);
          setChat(roomData.chat);
          setMembers(roomData.members);
        }
      } else {
        setChannels([]);
        setChat([]);
        setMembers([]);
      }
      /** */
    };
    fetchRoomData(roomSelected ?? "");
    currentRoom.current = roomSelected ?? "";
  }, [roomSelected]);

  return (
    <div>
      <div className=" grid grid-cols-8 h-dvh">
        <div className="bg-gray-900 ">
          <List
            rooms={rooms ?? []}
            getRoom={(room: string) => {
              if (room !== currentRoom.current) setRoomSelected(room);
              else setRoomSelected("");
            }}
          />
        </div>
        <div className="bg-gray-700 col-span-2 ">
          <List channels={channels ?? []} />
        </div>
        <div className="col-span-4 bg-gray-800 ">
          <List chat={chat ?? []} />
        </div>
        <div className=" bg-gray-950 ">
          <List members={members ?? []} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
