import { db } from "@/lib/db";

export async function getAccounts(userId: string) {
  return await db.account.findMany({
    where: { userId },
    orderBy: { createdAt: "desc" },
  });
}

export async function getAccountById(id: string, userId: string) {
  return await db.account.findFirst({
    where: { id, userId },
    include: { transactions: { orderBy: { createdAt: "desc" } } },
  });
}

export async function createAccount(data: {
  userId: string;
  accountType: string;
}) {
  const accountNo = "AC" + Math.floor(100000000 + Math.random() * 900000000);

  return await db.account.create({
    data: {
      userId: data.userId,
      accountType: data.accountType,
      accountNo,
      balance: 0,
    },
  });
}
