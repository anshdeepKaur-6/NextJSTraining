import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import { getNotifications } from "@/services/notificationService";

export default async function NotificationsPage() {
  const user = await getCurrentUser();
  if (!user) redirect("/login");

  const notifications = await getNotifications(user.id);

  return (
    <main className="px-4 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-6">
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">
            Notifications
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Alerts and updates about your account activity.
          </p>
        </div>

        <div className="space-y-4">
          {notifications.length === 0 ? (
            <div className="rounded-3xl border border-slate-200 bg-white/80 p-10 text-center shadow-xl backdrop-blur-xl">
              <p className="text-lg font-semibold text-slate-900">
                No notifications
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Notifications will appear here after transactions.
              </p>
            </div>
          ) : (
            notifications.map((n) => (
              <div
                key={n.id}
                className="rounded-3xl border border-slate-200 bg-white/80 p-6 shadow-xl backdrop-blur-xl"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-base font-extrabold text-slate-900">
                      {n.title}
                    </p>
                    <p className="mt-1 text-sm text-slate-600">{n.message}</p>

                    <p className="mt-3 text-xs font-semibold text-slate-500">
                      {new Date(n.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      n.type === "ALERT"
                        ? "bg-red-50 text-red-700"
                        : n.type === "SECURITY"
                        ? "bg-amber-50 text-amber-700"
                        : "bg-blue-50 text-blue-700"
                    }`}
                  >
                    {n.type}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
