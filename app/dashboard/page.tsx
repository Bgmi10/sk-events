import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import LogoutButton from "./logout-button";

export default async function DashboardPage() {
  const admin = await getAdmin();

  if (!admin) {
    redirect("/admin/login");
  }

  const [total, newEnquiries, bookedEnquiries, recentEnquiries] =
    await Promise.all([
      prisma.enquiry.count(),
      prisma.enquiry.count({
        where: { status: "new" },
      }),
      prisma.enquiry.count({
        where: { status: "booked" },
      }),
      prisma.enquiry.findMany({
        take: 10,
        orderBy: { createdAt: "desc" },
      }),
    ]);

  return (
    <main className="min-h-screen bg-neutral-950 text-white">

      <header className="flex items-center justify-between border-b border-neutral-800 px-8 py-5">
        <div>
          <h1 className="text-xl font-semibold">Admin Dashboard</h1>
          <p className="text-sm text-neutral-400">
            Welcome, {admin.name}
          </p>
        </div>

        <LogoutButton />
      </header>

      <section className="mx-auto max-w-7xl space-y-8 px-6 py-10">

        <div>
          <h2 className="text-2xl font-semibold">
            Overview
          </h2>
          <p className="mt-1 text-sm text-neutral-400">
            Manage and track your enquiries.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-3">

          <StatCard title="Total Enquiries" value={total} />

          <StatCard title="New Enquiries" value={newEnquiries} />

          <StatCard title="Booked Enquiries" value={bookedEnquiries} />

        </div>

        <div className="overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900">

          <div className="border-b border-neutral-800 px-6 py-5">
            <h3 className="font-semibold">Recent Enquiries</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-neutral-950 text-neutral-400">
                <tr>
                  <th className="px-6 py-4">Name</th>
                  <th className="px-6 py-4">Phone</th>
                  <th className="px-6 py-4">Service</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Date</th>
                </tr>
              </thead>

              <tbody>
                {recentEnquiries.map((enquiry) => (
                  <tr
                    key={enquiry.id}
                    className="border-t border-neutral-800"
                  >
                    <td className="px-6 py-4">{enquiry.name}</td>
                    <td className="px-6 py-4">{enquiry.phone}</td>
                    <td className="px-6 py-4">{enquiry.service}</td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-neutral-800 px-3 py-1 text-xs">
                        {enquiry.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-neutral-400">
                      {enquiry.createdAt.toLocaleDateString("en-IN")}
                    </td>
                  </tr>
                ))}

                {recentEnquiries.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-6 py-10 text-center text-neutral-500"
                    >
                      No enquiries found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </div>
      </section>
    </main>
  );
}

function StatCard({
  title,
  value,
}: {
  title: string;
  value: number;
}) {
  return (
    <div className="rounded-2xl border border-neutral-800 bg-neutral-900 p-6">
      <p className="text-sm text-neutral-400">{title}</p>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
    </div>
  );
}