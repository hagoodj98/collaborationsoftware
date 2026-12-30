import { defineRelations } from "drizzle-orm";
import { foreignKey, integer, pgTable, primaryKey, varchar } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({ length: 255 }).notNull().unique(),
  email: varchar({ length: 255 }).notNull().unique(),
})

export const realms = pgTable("realms", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({ length: 255 }).notNull().unique(),
})

export const realmChannels = pgTable("realm_channels", {
  realm_id: integer().notNull().references(() => realms.id),
  name: varchar({ length: 255 }).notNull(),
}, (t) => [
  primaryKey({ columns: [t.realm_id, t.name] })
])

export const realmMessages = pgTable("realm_messages", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),

  text: varchar({ length: 255 }).notNull(),

  realm_id: integer().notNull(),
  channel_name: varchar({ length: 255 }).notNull(),
}, (t) => [
  foreignKey({
    columns: [t.realm_id, t.channel_name],
    foreignColumns: [realmChannels.realm_id, realmChannels.name],
  })
])

export const userFriends = pgTable("user_friends", {
  user_id: integer().notNull().references(() => users.id),
  friend_id: integer().notNull().references(() => users.id),
}, (t) => [
  primaryKey({ columns: [t.user_id, t.friend_id] })
])

export const userRealms = pgTable("user_realms", {
  user_id: integer().notNull().references(() => users.id),
  realm_id: integer().notNull().references(() => realms.id),
}, (t) => [
  primaryKey({ columns: [t.user_id, t.realm_id] })
])

export const relations = defineRelations({ users, realms, userFriends, userRealms, realmChannels, realmMessages }, (r) => ({
  users: {
    friends: r.many.users({
      from: r.users.id.through(r.userFriends.user_id),
      to: r.users.id.through(r.userFriends.user_id),
    }),
    realms: r.many.realms({
      from: r.users.id.through(r.userRealms.user_id),
      to: r.realms.id.through(r.userRealms.realm_id)
    })
  },
  realms: {
    users: r.many.users({
      from: r.realms.id.through(r.userRealms.realm_id),
      to: r.users.id.through(r.userRealms.user_id)
    }),
    channels: r.many.realmChannels({
      from: r.realms.id,
      to: r.realmChannels.realm_id
    }),
  },
  realmChannels: {
    messages: r.many.realmMessages({
      from: [r.realmChannels.name, r.realmChannels.realm_id],
      to: [r.realmMessages.channel_name, r.realmMessages.realm_id]
    }),
  },
}))
