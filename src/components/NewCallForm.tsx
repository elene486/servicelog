"use client"

import { useActionState, useEffect, useState } from "react"
import { createServiceCall, type ActionState } from "@/app/actions"
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export default function NewCallForm() {
  const [state, formAction, pending] = useActionState<ActionState | null, FormData>(
    createServiceCall,
    null,
  )
  const [formKey, setFormKey] = useState(0)
  const [showSuccess, setShowSuccess] = useState(false)

  useEffect(() => {
    if (state?.success) {
      setShowSuccess(true)
      setFormKey((k) => k + 1)
      const timer = setTimeout(() => setShowSuccess(false), 3000)
      return () => clearTimeout(timer)
    }
  }, [state])

  return (
    <Card>
      <CardHeader>
        <CardTitle>New Service Call</CardTitle>
      </CardHeader>
      <CardContent>
        <form key={formKey} action={formAction} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="equipmentName">Equipment Name</Label>
              <Input id="equipmentName" name="equipmentName" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="location">Location</Label>
              <Input id="location" name="location" required />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="technicianName">Technician Name</Label>
              <Input id="technicianName" name="technicianName" required />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="status">Status</Label>
              <Select name="status" defaultValue="OPEN">
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="OPEN">Open</SelectItem>
                  <SelectItem value="IN_PROGRESS">In Progress</SelectItem>
                  <SelectItem value="RESOLVED">Resolved</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="issue">Issue Description</Label>
            <Textarea id="issue" name="issue" required rows={3} />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="notes">Notes (optional)</Label>
            <Textarea id="notes" name="notes" rows={2} />
          </div>

          <div className="flex items-center gap-4">
            <Button type="submit" disabled={pending}>
              {pending ? "Submitting…" : "Create Service Call"}
            </Button>
            {showSuccess && (
              <p className="text-sm text-green-600">Service call created successfully.</p>
            )}
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
