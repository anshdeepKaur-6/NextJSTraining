import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getAccountById } from "@/services/accountService";

export default async function AccountDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const { id } = await params;
  const account = await getAccountById(id, user.id);

  if (!account) {
    return (
      <main className="px-4 py-10">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-10 text-center shadow-xl backdrop-blur-xl">
            <h1 className="text-2xl font-extrabold text-slate-900">
              Account not found
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              This account does not exist or you don’t have access.
            </p>
            <Link
              href="/accounts"
              className="mt-6 inline-block rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200"
            >
              Back to Accounts
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl backdrop-blur-xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                {account.accountType} Account
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                Account No:{" "}
                <span className="font-semibold text-slate-900">
                  {account.accountNo}
                </span>
              </p>
            </div>

            <div className="text-right">
              <p className="text-sm font-semibold text-slate-600">
                Current Balance
              </p>
              <p className="mt-1 text-3xl font-extrabold text-slate-900">
                ₹{account.balance.toFixed(2)}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/transactions/deposit"
              className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02]"
            >
              Deposit
            </Link>

            <Link
              href="/transactions/withdraw"
              className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              Withdraw
            </Link>

            <Link
              href="/transactions/transfer"
              className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
            >
              Transfer
            </Link>
          </div>
        </div>

        {/* Transactions */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-slate-200 bg-white/80 shadow-xl backdrop-blur-xl">
          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-lg font-extrabold text-slate-900">
              Recent Transactions
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Latest activity for this account.
            </p>
          </div>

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
                    Description
                  </th>
                  <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-slate-600">
                    Date
                  </th>
                </tr>
              </thead>

              <tbody>
                {account.transactions.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-14 text-center">
                      <p className="text-sm font-semibold text-slate-900">
                        No transactions yet
                      </p>
                      <p className="mt-1 text-sm text-slate-600">
                        Deposit or transfer to create activity.
                      </p>
                    </td>
                  </tr>
                ) : (
                  account.transactions.map((tx) => (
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
                        {tx.description || "-"}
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
