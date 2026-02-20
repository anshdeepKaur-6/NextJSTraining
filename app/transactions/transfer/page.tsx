import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getAccounts } from "@/services/accountService";
import { transfer } from "@/services/transactionService";

export default async function TransferPage() {
    const user = await getCurrentUser();
    if (!user) redirect("/login");
    const currentUser = user;
    const accounts = await getAccounts(user.id);

    async function transferAction(formData: FormData) {
        "use server";

        const fromAccountId = String(formData.get("fromAccountId"));
        const toAccountNo = String(formData.get("toAccountNo"));
        const amount = Number(formData.get("amount"));

        await transfer(currentUser.id, fromAccountId, toAccountNo, amount);
    }

    return (
        <main className="px-4 py-10">
            <div className="mx-auto max-w-2xl">
                <div className="rounded-3xl border border-slate-200 bg-white/80 p-8 shadow-xl backdrop-blur-xl">
                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
                        Transfer Money
                    </h1>
                    <p className="mt-2 text-sm text-slate-600">
                        Transfer funds from your account to another account.
                    </p>

                    <form className="mt-8 space-y-5" action={transferAction}>
                        <select
                            name="fromAccountId"
                            required
                            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        >
                            <option value="">Select From Account</option>
                            {accounts.map((a) => (
                                <option key={a.id} value={a.id}>
                                    {a.accountType} - {a.accountNo} (₹{a.balance.toFixed(2)})
                                </option>
                            ))}
                        </select>

                        <input
                            name="toAccountNo"
                            placeholder="To Account Number (e.g. AC123456789)"
                            required
                            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />

                        <input
                            name="amount"
                            type="number"
                            step="0.01"
                            min="1"
                            placeholder="Amount (₹)"
                            required
                            className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                        />

                        <button className="w-full rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:scale-[1.01]">
                            Transfer
                        </button>
                    </form>
                </div>
            </div>
        </main>
    );
}
