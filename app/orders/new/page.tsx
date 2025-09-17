import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";
import OrderForm from "./orderForm";

export default async function NewOrderPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");
  return <OrderForm />;
}
