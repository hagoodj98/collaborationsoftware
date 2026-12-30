import { createClient } from "redis"
import { RealmMessage } from "../views"

const redis = createClient({ url: process.env.REDIS_URL })
const redisSubscriber = redis.duplicate()

redis.on("error", (err) => {
  console.error("Redis connection failed:", err)
})
redisSubscriber.on("error", (err) => {
  console.error("Redis Subscriber connection failed:", err)
})

await Promise.all([await redis.connect(), await redisSubscriber.connect()])
console.log("connected")


const realmKey = (realmId: string) => `realm:${realmId}:messages`

export async function subscribeToRealmMessages(realmID: string, callback: (msg: RealmMessage) => void) {
  await redisSubscriber.subscribe(realmKey(realmID), (message) => {
    const msg: RealmMessage = JSON.parse(message)
    callback(msg)
  })

  return () => {
    redisSubscriber.unsubscribe(realmKey(realmID))
  }
}

export async function publishRealmMessage(realmID: string, msg: RealmMessage) {
  await redis.publish(realmKey(realmID), JSON.stringify(msg))
}
