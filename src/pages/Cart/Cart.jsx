import CartTable from "./components/CartTable";
import CartCheckoutActions from "./components/CartCheckoutActions";

export default function Cart() {
  return (
    <div
      className=" mt-32 px-4 pb-12 sm:px-6 lg:px-12"
      dir="rtl"
    >

      <CartTable />
      <CartCheckoutActions />
    </div>
  );
}
