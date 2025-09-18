import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import Link from "next/link";

export default async function OrdersPage(props: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return (
      <div className="card">
        <h1 className="text-xl font-semibold">Not signed in</h1>
        <p className="mt-2">
          Please <Link className="underline" href="/login">sign in</Link>.
        </p>
      </div>
    );
  }

  // Await searchParams
  const search = await props.searchParams;
  const page = Number(search.page ?? 1);
  const q = search.q ?? "";
  const status = search.status ?? "";
  const priority = search.priority ?? "";

  const where: any = {
    ...(session.user.role === "USER" ? { createdById: session.user.id } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q } }, // removed mode
            { description: { contains: q } },
          ],
        }
      : {}),
    ...(status ? { status } : {}),
    ...(priority ? { priority } : {}),
  };

  const [orders, total] = await Promise.all([
    prisma.workOrder.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip: (page - 1) * 10,
      take: 10,
      include: { createdBy: true, assignedTo: true },
    }),
    prisma.workOrder.count({ where }),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / 10));

  return (
    <div className="card">
      <section className="flex justify-between my-8">
        <h1 className="text-xl font-semibold mb-3">Orders</h1>
      <Link className="px-6 py-3 rounded-sm bg-white text-black mb-1" href='/orders/new'>Create new order</Link>
      </section>

      {/* search+filters */}
      <form className="flex flex-wrap gap-2 mb-5">
        <input name="q" defaultValue={q} placeholder="Search…" className="input" />
        <select name="status" defaultValue={status} className="input">
          <option value="">All statuses</option>
          <option value="OPEN">Open</option>
          <option value="IN_PROGRESS">In Progress</option>
          <option value="CLOSED">Closed</option>
        </select>
        <select name="priority" defaultValue={priority} className="input">
          <option value="">All priorities</option>
          <option value="LOW">Low</option>
          <option value="MED">Medium</option>
          <option value="HIGH">High</option>
        </select>
        <button type="submit" className="btn btn-secondary cursor-pointer">Apply Filter</button>
      </form>

      {orders.length === 0 && <p className="text-sm text-zinc-500">No orders yet.</p>}
      <div className="divide-y divide-zinc-200 dark:divide-zinc-800">
        <h1 className="text-center text-2xl my-2 py-2 font-semibold text-black rounded-md bg-white">
        Previous Orders ✨
      </h1>
        {orders.map((o) => (
          <div key={o.id} className="py-3 flex items-center justify-between">
            <div>
              <div className="font-medium">{o.title}</div>
              <div className="text-xs text-zinc-500">
                Created by {o.createdBy?.email} · Assigned to {o.assignedTo?.email ?? "—"}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="badge">{o.status.toLowerCase()}</span>
              <span className="badge">{o.priority.toLowerCase()}</span>
              <button className="px-2 py-1 bg-white/90 rounded-md text-black"><Link href={`/orders/${o?.id}`} > View Details</Link></button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination prev and next btn*/}
      {totalPages > 1 && (
        <div className="flex justify-between mt-4">
          {page > 1 ? (
            <Link href={`?page=${page - 1}&q=${q}&status=${status}&priority=${priority}`} className="btn">
              Previous
            </Link>
          ) : (
            <span />
          )}
          {page < totalPages && (
            <Link href={`?page=${page + 1}&q=${q}&status=${status}&priority=${priority}`} className="btn">
              Next
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
