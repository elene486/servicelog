"use client"

import { useTransition } from "react"
import { updateStatus, deleteServiceCall } from "@/app/actions"
import type { ServiceCall } from "@/generated/prisma/browser"
import { Status } from "@/generated/prisma/browser"
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const statusConfig: Record<Status, { label: string; className: string }> = {
  [Status.OPEN]: {
    label: "Open",
    className: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-400",
  },
  [Status.IN_PROGRESS]: {
    label: "In Progress",
    className:
      "bg-yellow-100 text-yellow-700 border-yellow-200 dark:bg-yellow-900/30 dark:text-yellow-400",
  },
  [Status.RESOLVED]: {
    label: "Resolved",
    className:
      "bg-green-100 text-green-700 border-green-200 dark:bg-green-900/30 dark:text-green-400",
  },
}

interface Props {
  call: ServiceCall
}

export default function ServiceCallCard({ call }: Props) {
  const [isPending, startTransition] = useTransition()

  function handleStatusChange(newStatus: string | null) {
    if (!newStatus) return
    startTransition(async () => {
      await updateStatus(call.id, newStatus)
    })
  }

  function handleDelete() {
    startTransition(async () => {
      await deleteServiceCall(call.id)
    })
  }

  const { label, className } = statusConfig[call.status]

  const formattedDate = new Date(call.createdAt).toLocaleString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  })

  return (
    <Card className={isPending ? "opacity-50 pointer-events-none" : ""}>
      <CardHeader>
        <div className="flex items-start justify-between gap-2">
          <CardTitle>{call.equipmentName}</CardTitle>
          <Badge className={className}>{label}</Badge>
        </div>
        <div className="text-sm text-muted-foreground">
          {call.location} &middot; {formattedDate}
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Issue
          </p>
          <p className="mt-0.5 text-sm">{call.issue}</p>
        </div>
        {call.notes && (
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Notes
            </p>
            <p className="mt-0.5 text-sm">{call.notes}</p>
          </div>
        )}
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
            Technician
          </p>
          <p className="mt-0.5 text-sm">{call.technicianName}</p>
        </div>
      </CardContent>
      <CardFooter className="flex items-center justify-between gap-4">
        <Select value={call.status} onValueChange={handleStatusChange} disabled={isPending}>
          <SelectTrigger className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value={Status.OPEN}>Open</SelectItem>
            <SelectItem value={Status.IN_PROGRESS}>In Progress</SelectItem>
            <SelectItem value={Status.RESOLVED}>Resolved</SelectItem>
          </SelectContent>
        </Select>
        <Button variant="destructive" size="sm" onClick={handleDelete} disabled={isPending}>
          Delete
        </Button>
      </CardFooter>
    </Card>
  )
}
