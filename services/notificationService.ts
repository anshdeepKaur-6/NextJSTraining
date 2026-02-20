import { db } from "@/lib/db";

export async function createNotification(data: {
  userId: string;
  title: string;
  message: string;
  type: string;
}) {
  return await db.notification.create({
    data,
  });
}

export async function getNotifications(userId: string) {
  return await db.notification.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}
