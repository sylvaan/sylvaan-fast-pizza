import { getOrder } from "../../services/apiRestaurant";
import type { Params } from "react-router-dom";

export async function loader({ params }: { params: Params<"orderId"> }) {
  if (!params.orderId) throw new Error("Order ID missing");
  const order = await getOrder(params.orderId);
  return order;
}
