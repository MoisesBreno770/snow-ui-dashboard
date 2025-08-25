import { OrderListTableWrapper } from "../components/OrderList/OrderListTableWrapper"
import { Layout } from "../Layout"

export const OrderList = () => {
    return (
        <Layout>
            <section className="flex items-center gap-1">
                <p className="font-semibold text-sm">Order List</p>
            </section>
            <OrderListTableWrapper />
        </Layout>
    )
}