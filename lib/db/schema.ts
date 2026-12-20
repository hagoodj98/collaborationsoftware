import { defineRelations } from "drizzle-orm";
import { integer, pgTable, primaryKey, varchar } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({ length: 255 }).notNull().unique(),
  email: varchar({ length: 255 }).notNull().unique(),
})

export const realms = pgTable("realms", {
  id: integer().primaryKey().generatedAlwaysAsIdentity(),
  username: varchar({ length: 255 }).notNull().unique(),
})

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

export const relations = defineRelations({ users, realms, userFriends, userRealms }, (r) => ({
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
    users: r.many.users(),
  }
}))
