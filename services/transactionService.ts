import { db } from "@/lib/db";
import { createNotification } from "@/services/notificationService";


export async function deposit(userId: string, accountId: string, amount: number) {
  const account = await db.account.findFirst({
    where: { id: accountId, userId },
  });

  if (!account) throw new Error("Account not found");
  if (amount <= 0) throw new Error("Amount must be greater than 0");

  await db.account.update({
    where: { id: accountId },
    data: { balance: account.balance + amount },
  });

  const tx = await db.transaction.create({
    data: {
      type: "DEPOSIT",
      amount,
      accountId,
      description: "Deposit",
    },
  });

  await createNotification({
    userId,
    title: "Deposit Successful",
    message: `₹${amount} deposited into account ${account.accountNo}`,
    type: "INFO",
  });

  return tx;
}

export async function withdraw(userId: string, accountId: string, amount: number) {
  const account = await db.account.findFirst({
    where: { id: accountId, userId },
  });

  if (!account) throw new Error("Account not found");
  if (amount <= 0) throw new Error("Amount must be greater than 0");
  if (account.balance < amount) throw new Error("Insufficient balance");

  await db.account.update({
    where: { id: accountId },
    data: { balance: account.balance - amount },
  });

  const tx = await db.transaction.create({
    data: {
      type: "WITHDRAW",
      amount,
      accountId,
      description: "Withdraw",
    },
  });

  await createNotification({
    userId,
    title: "Withdrawal Successful",
    message: `₹${amount} withdrawn from account ${account.accountNo}`,
    type: "ALERT",
  });

  return tx;
}

export async function transfer(
  userId: string,
  fromAccountId: string,
  toAccountNo: string,
  amount: number
) {
  const fromAccount = await db.account.findFirst({
    where: { id: fromAccountId, userId },
  });

  if (!fromAccount) throw new Error("From account not found");
  if (amount <= 0) throw new Error("Amount must be greater than 0");
  if (fromAccount.balance < amount) throw new Error("Insufficient balance");

  const toAccount = await db.account.findUnique({
    where: { accountNo: toAccountNo },
  });

  if (!toAccount) throw new Error("To account not found");

  // debit
  await db.account.update({
    where: { id: fromAccount.id },
    data: { balance: fromAccount.balance - amount },
  });

  // credit
  await db.account.update({
    where: { id: toAccount.id },
    data: { balance: toAccount.balance + amount },
  });

  const tx = await db.transaction.create({
    data: {
      type: "TRANSFER",
      amount,
      accountId: fromAccount.id,
      toAccountNo,
      description: "Transfer",
    },
  });

  await createNotification({
    userId,
    title: "Transfer Successful",
    message: `₹${amount} transferred to ${toAccountNo}`,
    type: "INFO",
  });

  return tx;
}
