import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, XAxis, YAxis } from "recharts";
import { useTheme } from "../../context/ThemeContext";

type ArrayProjectionsVsActuaisChart = {
    label: string;
    value: number;
    cal: number;
    bgColorLightValue: string;
    bgColorDarkValue: string;
    bgColorLightCal: string;
    bgColorDarkCal: string;
}

const projectionsVsActuaisChart: ArrayProjectionsVsActuaisChart[] = [
    { label: 'Jan', value: 16_000_000, bgColorLightValue: '#A8C5DA', bgColorDarkValue: '#A8C5DA', cal: 4_000_000, bgColorLightCal: '#A8C5DA80', bgColorDarkCal: '#A8C5DA80' },
    { label: 'Feb', value: 20_000_000, bgColorLightValue: '#A8C5DA', bgColorDarkValue: '#A8C5DA', cal: 4_000_000, bgColorLightCal: '#A8C5DA80', bgColorDarkCal: '#A8C5DA80' },
    { label: 'Mar', value: 18_000_000, bgColorLightValue: '#A8C5DA', bgColorDarkValue: '#A8C5DA', cal: 4_000_000, bgColorLightCal: '#A8C5DA80', bgColorDarkCal: '#A8C5DA80' },
    { label: 'Apr', value: 18_000_000, bgColorLightValue: '#A8C5DA', bgColorDarkValue: '#A8C5DA', cal: 4_000_000, bgColorLightCal: '#A8C5DA80', bgColorDarkCal: '#A8C5DA80' },
    { label: 'May', value: 6_000_000, bgColorLightValue: '#A8C5DA', bgColorDarkValue: '#A8C5DA', cal: 4_000_000, bgColorLightCal: '#A8C5DA80', bgColorDarkCal: '#A8C5DA80' },
    { label: 'Jun', value: 19_000_000, bgColorLightValue: '#A8C5DA', bgColorDarkValue: '#A8C5DA', cal: 4_000_000, bgColorLightCal: '#A8C5DA80', bgColorDarkCal: '#A8C5DA80' },
]

export const ProjectionsVsActuaisChart = () => {
    const { theme } = useTheme();

    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full h-full flex flex-col gap-4">
            <p className="font-semibold text-sm">Projections Vs Actuais</p>

            <ResponsiveContainer width="100%" height={168}>
                <BarChart data={projectionsVsActuaisChart}>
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

                    <Bar dataKey="value" stackId='a' isAnimationActive={true} animationDuration={1500} barSize={20} >
                        {projectionsVsActuaisChart.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={theme === 'dark' ? entry.bgColorLightValue : entry.bgColorDarkValue}
                            />
                        ))}
                    </Bar>

                    <Bar dataKey="cal" stackId='a' isAnimationActive={true} animationDuration={1500} barSize={20} radius={[6, 6, 0, 0]} >
                        {projectionsVsActuaisChart.map((entry, index) => (
                            <Cell
                                key={`cell-${index}`}
                                fill={theme === 'dark' ? entry.bgColorLightCal : entry.bgColorDarkCal}
                            />
                        ))}
                    </Bar>
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}