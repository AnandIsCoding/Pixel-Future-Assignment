"use server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const schema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  priority: z.enum(["LOW","MED","HIGH"])
});

export async function createOrder(input: unknown) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { error: "Not authenticated" };

  const parsed = schema.safeParse(input);
  if (!parsed.success) return { error: "Invalid input" };

  await prisma.workOrder.create({
    data: {
      ...parsed.data,
      status: "OPEN",
      createdById: session.user.id
    }
  });

  revalidatePath("/orders");

  return { success: true, message: "Order created successfully!" };
}



// get details by id

export async function getOrderById(orderId: string) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { error: "Not authenticated" };

  if (!orderId) return { error: "Order ID is required" };

  try {
    const order = await prisma.workOrder.findUnique({
      where: { id: orderId },
      include: { createdBy: { select: { id: true, name: true, email: true } } } // optional
    });

    if (!order) return { error: "Order not found" };

    // restrict normal users to only their own orders
    if (session.user.role !== "MANAGER" && order.createdById !== session.user.id) {
      return { error: "Access denied" };
    }

    return { success: true, order };
  } catch (err) {
    console.error(err);
    return { error: "Failed to fetch order" };
  }
}


// update order

export async function updateOrder(orderId: string, data: unknown) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { error: "Not authenticated" };

  const parsed = schema.safeParse(data);
  if (!parsed.success) return { error: "Invalid input" };

  // Fetch order for access check
  const order = await prisma.workOrder.findUnique({ where: { id: orderId } });
  if (!order) return { error: "Order not found" };

  // USER can edit only own orders
  if (session.user.role === "USER" && order.createdById !== session.user.id) {
    return { error: "Unauthorized" };
  }

  await prisma.workOrder.update({
    where: { id: orderId },
    data: parsed.data,
  });

  return { success: true };
}