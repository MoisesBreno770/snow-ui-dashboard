import { OverviewEcommerce } from "../components/Ecommerce/OverviewEcommerce"
import { ProjectionsVsActuaisChart } from "../components/Ecommerce/ProjectionsVsActuaisChart"
import { RevenueByLocation } from "../components/Ecommerce/RevenueByLocation"
import { RevenueLineChart } from "../components/Ecommerce/RevenueLineChart"
import { TopSellingProductsTable } from "../components/Ecommerce/TopSellingProductsTable"
import { TotalSales } from "../components/Ecommerce/TotalSalesChart"
import { Layout } from "../Layout"

export const Ecommerce = () => {
    return (
        <Layout>
            <section className="flex items-center gap-1">
                <p className="font-semibold text-sm">eCommerce</p>
            </section>

            <section className="flex flex-col xl:flex-row xl:items-stretch gap-7">
                <article className="basis-full xl:basis-[50%]">
                    <OverviewEcommerce />
                </article>

                <article className="basis-full xl:basis-[50%]">
                    <ProjectionsVsActuaisChart />
                </article>
            </section>

            <section className="flex flex-col xl:flex-row xl:items-stretch gap-7">
                <article className="basis-full xl:basis-[76.6%]">
                    <RevenueLineChart />
                </article>

                <article className="basis-full xl:basis-[23.4%]">
                    <RevenueByLocation />
                </article>
            </section>

            <section className="flex flex-col xl:flex-row xl:items-stretch gap-7">
                <article className="basis-full xl:basis-[76.6%]">
                    <TopSellingProductsTable />
                </article>

                <article className="basis-full xl:basis-[23.4%]">
                    <TotalSales />
                </article>
            </section>
        </Layout>
    )
}