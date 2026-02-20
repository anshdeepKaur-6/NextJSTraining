import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { db } from "@/lib/db";

export default async function TransactionsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const transactions = await db.transaction.findMany({
    where: {
      account: {
        userId: user.id,
      },
    },
    include: {
      account: true,
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Transactions
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            View all deposits, withdrawals, and transfers.
          </p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white/80 shadow-xl backdrop-blur-xl">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50/80">
                <tr>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">
                    Type
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">
                    Amount
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">
                    Account No
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">
                    Date
                  </th>
                </tr>
              </thead>

              <tbody>
                {transactions.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-14 text-center">
                      <p className="text-sm font-semibold text-slate-900">
                        No transactions found
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Try making a deposit or transfer.
                      </p>
                    </td>
                  </tr>
                ) : (
                  transactions.map((tx) => (
                    <tr
                      key={tx.id}
                      className="border-t border-slate-100 hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-5 text-sm font-semibold text-slate-900">
                        {tx.type}
                      </td>
                      <td className="px-6 py-5 text-sm text-slate-700">
                        ₹{tx.amount.toFixed(2)}
                      </td>
                      <td className="px-6 py-5 text-sm text-slate-700">
                        {tx.account.accountNo}
                        {tx.toAccountNo ? (
                          <span className="ml-2 text-xs font-semibold text-blue-600">
                            → {tx.toAccountNo}
                          </span>
                        ) : null}
                      </td>
                      <td className="px-6 py-5 text-sm text-slate-600">
                        {new Date(tx.createdAt).toLocaleString()}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
