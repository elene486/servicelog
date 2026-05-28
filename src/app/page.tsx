import { prisma } from "@/lib/prisma"
import { Status } from "@/generated/prisma/client"
import NewCallForm from "@/components/NewCallForm"
import ServiceCallCard from "@/components/ServiceCallCard"

export default async function Home() {
  const calls = await prisma.serviceCall.findMany({
    orderBy: { createdAt: "desc" },
  })

  const openCount = calls.filter((c) => c.status === Status.OPEN).length
  const inProgressCount = calls.filter((c) => c.status === Status.IN_PROGRESS).length
  const resolvedCount = calls.filter((c) => c.status === Status.RESOLVED).length

  return (
    <div className="min-h-screen bg-muted/40 py-8 px-4">
      <div className="mx-auto max-w-3xl space-y-8">
        <header>
          <h1 className="text-3xl font-bold tracking-tight">ServiceLog</h1>
          <p className="mt-1 text-muted-foreground">Field Service Management</p>
        </header>

        <div className="grid grid-cols-3 gap-4">
          <StatCard label="Open" count={openCount} colorClass="text-red-600" />
          <StatCard label="In Progress" count={inProgressCount} colorClass="text-yellow-600" />
          <StatCard label="Resolved" count={resolvedCount} colorClass="text-green-600" />
        </div>

        <NewCallForm />

        <section className="space-y-4">
          {calls.length === 0 ? (
            <p className="py-8 text-center text-muted-foreground">No service calls yet.</p>
          ) : (
            calls.map((call) => <ServiceCallCard key={call.id} call={call} />)
          )}
        </section>
      </div>
    </div>
  )
}

function StatCard({
  label,
  count,
  colorClass,
}: {
  label: string
  count: number
  colorClass: string
}) {
  return (
    <div className="rounded-xl bg-card p-4 text-center ring-1 ring-foreground/10">
      <div className={`text-3xl font-bold ${colorClass}`}>{count}</div>
      <div className="mt-0.5 text-sm text-muted-foreground">{label}</div>
    </div>
  )
}
