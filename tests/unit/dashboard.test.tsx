import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, test } from "vitest";
import Dashboard from "../../app/components/Dashboard";
import { rooms } from "../room-data";

afterEach(cleanup);

test("switches room data and clears it when the selected room is clicked again", async () => {
  const user = userEvent.setup();
  render(<Dashboard rooms={[1, 2, 3]} />);

  let previousData: string[] = [];
  for (const room of rooms) {
    await user.click(screen.getByRole("button", { name: room.name }));

    for (const name of room.data) {
      expect(screen.getByRole("button", { name: name.trim() })).toBeTruthy();
    }
    for (const name of previousData.filter((item) => !room.data.includes(item))) {
      expect(screen.queryByRole("button", { name: name.trim() })).toBeNull();
    }
    previousData = room.data;
  }

  await user.click(screen.getByRole("button", { name: "Room 3" }));
  for (const name of previousData) {
    expect(screen.queryByRole("button", { name: name.trim() })).toBeNull();
  }
});