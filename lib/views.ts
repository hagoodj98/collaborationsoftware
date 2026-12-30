import { realmMessages, users } from "./db/schema";

type RealmMessageBase = {
  realmID: string
}

export type RealmMessage = RealmMessageBase & (
  {
    type: "ping"
  } | {
    type: "chatMessage",
    chatMessage: typeof realmMessages.$inferSelect
  } | {
    type: "newMember",
    member: typeof users.$inferSelect
  }
);
