import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { useTheme } from "../../context/ThemeContext";

type ArrayTrafficByDeviceChart = {
    label: string;
    value: number;
    bgColorLight: string;
    bgColorDark: string;
}

const trafficByDeviceChart: ArrayTrafficByDeviceChart[] = [
    { label: 'Linux', value: 20_000_000, bgColorLight: '#95A4FC', bgColorDark: '#95A4FC' },
    { label: 'Mac', value: 24_000_000, bgColorLight: '#BAEDBD', bgColorDark: '#BAEDBD' },
    { label: 'iOS', value: 22_000_000, bgColorLight: '#C6C7F8', bgColorDark: '#1C1C1C' },
    { label: 'Windows', value: 22_000_000, bgColorLight: '#B1E3FF', bgColorDark: '#B1E3FF' },
    { label: 'Android', value: 10_000_000, bgColorLight: '#A8C5DA', bgColorDark: '#A8C5DA' },
    { label: 'Other', value: 23_000_000, bgColorLight: '#A1E3CB', bgColorDark: '#A1E3CB' },
]

export const TrafficByDeviceChart = () => {
    const { theme } = useTheme();

    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full h-full flex flex-col gap-4">
            <p className="font-semibold text-sm">Traffic By Device</p>

            <ResponsiveContainer width="100%" height={196}>
                <BarChart data={trafficByDeviceChart}>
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
                        width={35}
                        ticks={[0, 10_000_000, 20_000_000, 30_000_000]}
                        domain={[0, 30_000_000]}
                        tick={{
                            fill: theme === 'dark' ? '#FFFFFF66' : '#1C1C1C66',
                            fontSize: 12
                        }}
                    />

                    <Bar dataKey="value" isAnimationActive={true} animationDuration={1500} barSize={20} radius={[6, 6, 0, 0]} >
                        {trafficByDeviceChart.map((entry, index) => (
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