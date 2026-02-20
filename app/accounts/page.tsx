import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getAccounts, createAccount } from "@/services/accountService";

export default async function AccountsPage() {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
    const currentUser = user;

    //   async function createSavings() {
    //     "use server";
    //     await createAccount({ userId: user.id, accountType: "SAVINGS" });
    //   }

    //   async function createCurrent() {
    //     "use server";
    //     await createAccount({ userId: user.id, accountType: "CURRENT" });
    //   }

    async function createSavings() {
        "use server";
        await createAccount({ userId: currentUser.id, accountType: "SAVINGS" });
    }

    async function createCurrent() {
        "use server";
        await createAccount({ userId: currentUser.id, accountType: "CURRENT" });
    }

    const accounts = await getAccounts(currentUser.id);

    return (
        <main className="px-4 py-10">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                            Accounts
                        </h1>
                        <p className="mt-1 text-sm text-slate-600">
                            View and manage your bank accounts.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 sm:flex-row">
                        <form action={createSavings}>
                            <button className="rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.02] active:scale-[0.98]">
                                + Create Savings
                            </button>
                        </form>

                        <form action={createCurrent}>
                            <button className="rounded-2xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 shadow-sm transition hover:bg-slate-50">
                                + Create Current
                            </button>
                        </form>
                    </div>
                </div>

                {/* Accounts Grid */}
                <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                    {accounts.length === 0 ? (
                        <div className="rounded-3xl border border-slate-200 bg-white/80 p-10 text-center shadow-xl backdrop-blur-xl md:col-span-2">
                            <p className="text-lg font-semibold text-slate-900">
                                No accounts found
                            </p>
                            <p className="mt-2 text-sm text-slate-600">
                                Create a savings or current account to start.
                            </p>
                        </div>
                    ) : (
                        accounts.map((acc) => (
                            <Link
                                key={acc.id}
                                href={`/accounts/${acc.id}`}
                                className="group rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-2xl"
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm font-semibold text-slate-600">
                                            {acc.accountType}
                                        </p>
                                        <p className="mt-2 text-xl font-extrabold text-slate-900">
                                            ₹{acc.balance.toFixed(2)}
                                        </p>
                                        <p className="mt-2 text-sm text-slate-600">
                                            Account No:{" "}
                                            <span className="font-semibold text-slate-900">
                                                {acc.accountNo}
                                            </span>
                                        </p>
                                    </div>

                                    <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                                        {acc.status}
                                    </span>
                                </div>

                                <div className="mt-6 flex items-center justify-between">
                                    <p className="text-sm font-semibold text-blue-600">
                                        View Details →
                                    </p>
                                    <p className="text-xs text-slate-500">
                                        Created: {new Date(acc.createdAt).toLocaleDateString()}
                                    </p>
                                </div>
                            </Link>
                        ))
                    )}
                </div>
            </div>
        </main>
    );
}
