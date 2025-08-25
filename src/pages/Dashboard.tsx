import { OverviewUsers } from "../components/Dashboard/OverviewUsers"
import { Layout } from "../Layout"
import IconArrowDown from '../assets/images/icons/arrowDown.svg?react';
import { UserGrowthChart } from "../components/Dashboard/UserGrowthChart";
import { TrafficByWebsite } from "../components/Dashboard/TrafficByWebsite";
import { TrafficByDeviceChart } from "../components/Dashboard/TrafficByDeviceChart";
import { TrafficByLocationChart } from "../components/Dashboard/TrafficByLocationChart";
import { MarketingAndSEOChart } from "../components/Dashboard/MarketingAndSEOChart";

export const Dashboard = () => {
    return (
        <Layout>
            <section className="flex items-center gap-1">
                <p className="font-semibold text-sm">Today</p>
                <IconArrowDown fill="none" className="cursor-pointer text-[#1C1C1C]/40 dark:text-white/40" />
            </section>
            <OverviewUsers />

            <section className="flex flex-col xl:flex-row xl:items-stretch gap-7">
                <article className="basis-full xl:basis-[76.6%]">
                    <UserGrowthChart />
                </article>

                <article className="basis-full xl:basis-[23.4%]">
                    <TrafficByWebsite />
                </article>
            </section>

            <section className="flex flex-col xl:flex-row xl:items-stretch gap-7">
                <article className="basis-full xl:basis-[50%]">
                    <TrafficByDeviceChart />
                </article>

                <article className="basis-full xl:basis-[50%]">
                    <TrafficByLocationChart />
                </article>
            </section>

            <section className="flex flex-col xl:flex-row xl:items-stretch gap-7">
                <article className="basis-full">
                    <MarketingAndSEOChart />
                </article>
            </section>
        </Layout>
    )
}