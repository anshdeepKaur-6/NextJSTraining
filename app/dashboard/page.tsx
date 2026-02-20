import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getAccounts } from "@/services/accountService";
import { getNotifications } from "@/services/notificationService";

export default async function DashboardPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const accounts = await getAccounts(user.id);
  const notifications = await getNotifications(user.id);

  const totalBalance = accounts.reduce((sum, a) => sum + a.balance, 0);

  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white/70 p-8 shadow-xl backdrop-blur-xl">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-blue-200/40 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 bottom-0 h-80 w-80 rounded-full bg-purple-200/40 blur-3xl" />

          <div className="relative">
            <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
              Welcome, {user.name}
            </h1>
            <p className="mt-2 text-sm text-slate-600">
              Manage your bank accounts, transactions, and notifications.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/accounts"
                className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-center text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] active:scale-[0.98]"
              >
                View Accounts
              </Link>

              <Link
                href="/transactions"
                className="rounded-2xl border border-slate-200 bg-white px-6 py-3 text-center text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50"
              >
                View Transactions
              </Link>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur-xl">
            <p className="text-sm font-semibold text-slate-600">
              Total Accounts
            </p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">
              {accounts.length}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur-xl">
            <p className="text-sm font-semibold text-slate-600">
              Total Balance
            </p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">
              ₹{totalBalance.toFixed(2)}
            </p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur-xl">
            <p className="text-sm font-semibold text-slate-600">
              Notifications
            </p>
            <p className="mt-2 text-3xl font-extrabold text-slate-900">
              {notifications.length}
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
