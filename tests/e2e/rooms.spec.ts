import { expect, test } from "@playwright/test";
import { rooms } from "../room-data";

test("switches room data and clears it when the selected room is clicked again", async ({
  page,
}) => {
  await page.goto("/");

  let previousData: string[] = [];
  for (const room of rooms) {
    await page.getByRole("button", { name: room.name, exact: true }).click();

    for (const name of room.data) {
      await expect(
        page.getByRole("button", { name: name.trim(), exact: true }),
      ).toBeVisible();
    }
    for (const name of previousData.filter(
      (item) => !room.data.includes(item),
    )) {
      await expect(
        page.getByRole("button", { name: name.trim(), exact: true }),
      ).toHaveCount(0);
    }
    previousData = room.data;
  }

  await page.getByRole("button", { name: "Room 3", exact: true }).click();
  for (const name of previousData) {
    await expect(
      page.getByRole("button", { name: name.trim(), exact: true }),
    ).toHaveCount(0);
  }
});
