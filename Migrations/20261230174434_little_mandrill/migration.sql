CREATE TABLE "realm_channels" (
	"realm_id" integer,
	"name" varchar(255),
	CONSTRAINT "realm_channels_pkey" PRIMARY KEY("realm_id","name")
);
--> statement-breakpoint
CREATE TABLE "realm_messages" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "realm_messages_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"text" varchar(255) NOT NULL,
	"realm_id" integer NOT NULL,
	"channel_name" varchar(255) NOT NULL
);
--> statement-breakpoint
CREATE TABLE "realms" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "realms_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"username" varchar(255) NOT NULL UNIQUE
);
--> statement-breakpoint
CREATE TABLE "user_friends" (
	"user_id" integer,
	"friend_id" integer,
	CONSTRAINT "user_friends_pkey" PRIMARY KEY("user_id","friend_id")
);
--> statement-breakpoint
CREATE TABLE "user_realms" (
	"user_id" integer,
	"realm_id" integer,
	CONSTRAINT "user_realms_pkey" PRIMARY KEY("user_id","realm_id")
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" integer PRIMARY KEY GENERATED ALWAYS AS IDENTITY (sequence name "users_id_seq" INCREMENT BY 1 MINVALUE 1 MAXVALUE 2147483647 START WITH 1 CACHE 1),
	"username" varchar(255) NOT NULL UNIQUE,
	"email" varchar(255) NOT NULL UNIQUE
);
--> statement-breakpoint
ALTER TABLE "realm_channels" ADD CONSTRAINT "realm_channels_realm_id_realms_id_fkey" FOREIGN KEY ("realm_id") REFERENCES "realms"("id");--> statement-breakpoint
ALTER TABLE "realm_messages" ADD CONSTRAINT "realm_messages_ez5QPZuwOdyd_fkey" FOREIGN KEY ("realm_id","channel_name") REFERENCES "realm_channels"("realm_id","name");--> statement-breakpoint
ALTER TABLE "user_friends" ADD CONSTRAINT "user_friends_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "user_friends" ADD CONSTRAINT "user_friends_friend_id_users_id_fkey" FOREIGN KEY ("friend_id") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "user_realms" ADD CONSTRAINT "user_realms_user_id_users_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id");--> statement-breakpoint
ALTER TABLE "user_realms" ADD CONSTRAINT "user_realms_realm_id_realms_id_fkey" FOREIGN KEY ("realm_id") REFERENCES "realms"("id");