import { redirect } from "next/navigation";

// Checkout now happens on the cart page.
export default function CheckoutPage() {
  redirect("/cart");
}
