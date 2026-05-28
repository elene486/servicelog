"use server"

import { revalidatePath } from "next/cache"
import { prisma } from "@/lib/prisma"
import { Status } from "@/generated/prisma/client"

export type ActionState = {
  success: boolean
  message: string
}

export async function createServiceCall(
  _prevState: ActionState | null,
  formData: FormData,
): Promise<ActionState> {
  const equipmentName = formData.get("equipmentName") as string
  const location = formData.get("location") as string
  const issue = formData.get("issue") as string
  const status = (formData.get("status") as Status) ?? Status.OPEN
  const technicianName = formData.get("technicianName") as string
  const notes = formData.get("notes") as string | null

  await prisma.serviceCall.create({
    data: {
      equipmentName,
      location,
      issue,
      status,
      technicianName,
      notes: notes || null,
    },
  })

  revalidatePath("/")
  return { success: true, message: "Service call created successfully." }
}

export async function updateStatus(id: number, status: string): Promise<void> {
  await prisma.serviceCall.update({
    where: { id },
    data: { status: status as Status },
  })
  revalidatePath("/")
}

export async function deleteServiceCall(id: number): Promise<void> {
  await prisma.serviceCall.delete({ where: { id } })
  revalidatePath("/")
}
