import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-zinc-50 text-zinc-900">
      <aside className="w-72 border-r border-zinc-200 bg-white p-6">
        <div className="mb-8 text-xl font-semibold">Dashboard</div>
        <nav className="flex flex-col gap-3">
          <Link
            href="/dashboard/users"
            className="rounded-md px-4 py-2 hover:bg-zinc-100"
          >
            Users
          </Link>
          {
            <Link
              href="/dashboard/settings"
              className="rounded-md px-4 py-2 hover:bg-zinc-100"
            >
              Settings
            </Link>
          }
        </nav>
      </aside>

      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
