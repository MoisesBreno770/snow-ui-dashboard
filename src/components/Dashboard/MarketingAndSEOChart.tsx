import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { useTheme } from "../../context/ThemeContext";

type ArrayMarketingAndSEO = {
    label: string;
    value: number;
    bgColorLight: string;
    bgColorDark: string;
}

const marketingAndSEO: ArrayMarketingAndSEO[] = [
    { label: 'Jan', value: 24_000_000, bgColorLight: '#95A4FC', bgColorDark: '#95A4FC' },
    { label: 'Feb', value: 28_000_000, bgColorLight: '#BAEDBD', bgColorDark: '#BAEDBD' },
    { label: 'Mar', value: 26_000_000, bgColorLight: '#C6C7F8', bgColorDark: '#1C1C1C' },
    { label: 'Apr', value: 29_000_000, bgColorLight: '#B1E3FF', bgColorDark: '#B1E3FF' },
    { label: 'May', value: 23_000_000, bgColorLight: '#A8C5DA', bgColorDark: '#A8C5DA' },
    { label: 'Jun', value: 28_000_000, bgColorLight: '#A1E3CB', bgColorDark: '#A1E3CB' },
    { label: 'Jul', value: 24_000_000, bgColorLight: '#95A4FC', bgColorDark: '#95A4FC' },
    { label: 'Aug', value: 28_000_000, bgColorLight: '#BAEDBD', bgColorDark: '#BAEDBD' },
    { label: 'Sep', value: 26_000_000, bgColorLight: '#C6C7F8', bgColorDark: '#1C1C1C' },
    { label: 'Oct', value: 29_000_000, bgColorLight: '#B1E3FF', bgColorDark: '#B1E3FF' },
    { label: 'Nov', value: 23_000_000, bgColorLight: '#A8C5DA', bgColorDark: '#A8C5DA' },
    { label: 'Dec', value: 28_000_000, bgColorLight: '#A1E3CB', bgColorDark: '#A1E3CB' },
]

export const MarketingAndSEOChart = () => {
    const { theme } = useTheme();

    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full h-full flex flex-col gap-4">
            <p className="font-semibold text-sm">Marketing & SEO</p>

            <ResponsiveContainer width="100%" height={240}>
                <BarChart data={marketingAndSEO}>
                    <CartesianGrid stroke={theme === 'dark' ? '#FFFFFF0D' : '#1C1C1C0D'} vertical={false} />
                    <XAxis
                        dataKey="label"
                        dy={10}
                        tickLine={false}
                        stroke={theme === 'dark' ? '#FFFFFF33' : '#1C1C1C33'}
                        tick={{
                            fill: theme === 'dark' ? '#FFFFFF66' : '#1C1C1C66',
                            fontSize: 12
                        }}
                    />
                    <YAxis
                        type="number"
                        dy={-1}
                        height={20}
                        axisLine={false}
                        tickLine={false}
                        tickFormatter={(value) =>
                            value === 0 ? "0" : `${value / 1_000_000}M`
                        }
                        width={30}
                        ticks={[0, 10_000_000, 20_000_000, 30_000_000]}
                        domain={[0, 30_000_000]}
                        tick={{
                            fill: theme === 'dark' ? '#FFFFFF66' : '#1C1C1C66',
                            fontSize: 12
                        }}
                    />

                    <Bar dataKey="value" barSize={20} radius={[6, 6, 0, 0]}>
                        {marketingAndSEO.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={theme === 'dark' ? entry.bgColorLight : entry.bgColorDark}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}