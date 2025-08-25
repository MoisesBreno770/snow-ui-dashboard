import { Cell, Pie, PieChart } from "recharts";
import { useTheme } from "../../context/ThemeContext";

type ArrayTotal = {
    label: string;
    value: number;
    bgColorLight: string;
    bgColorDark: string;
}

const totalSales: ArrayTotal[] = [
    { label: 'Direct', value: 300.56, bgColorLight: '#1C1C1C', bgColorDark: '#C6C7F8' },
    { label: 'Affilliate', value: 135.18, bgColorLight: '#BAEDBD', bgColorDark: '#BAEDBD' },
    { label: 'Sponsored', value: 154.02, bgColorLight: '#95A4FC', bgColorDark: '#95A4FC' },
    { label: 'E-mail', value: 48.96, bgColorLight: '#B1E3FF', bgColorDark: '#B1E3FF' },
]

export const TotalSales = () => {
    const { theme } = useTheme();

    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full flex flex-col gap-4 h-full">
            <p className="font-semibold text-sm">Total Sales</p>

            <div className="flex flex-col gap-4 h-49 w-full">
                <div className="!w-[120px] !h-[120px] self-center">
                    <PieChart width={120} height={120}>
                        <Pie
                            data={totalSales}
                            innerRadius="80%"
                            outerRadius="110%"
                            dataKey="value"
                            startAngle={90}
                            endAngle={-270}
                            paddingAngle={5}
                            cornerRadius={4}
                            stroke="none"
                            isAnimationActive={true}
                        >
                            {totalSales.map((entry, index) => (
                                <Cell
                                    key={`cell-${index}`}
                                    fill={theme === 'dark' ? entry.bgColorDark : entry.bgColorLight}
                                />
                            ))}
                        </Pie>
                    </PieChart>
                </div>

                <div className="flex flex-col px-4 gap-3">
                    {totalSales.map((entry, index) => (
                        <div key={index} className="flex items-center gap-2 justify-between">
                            <div className="flex items-center gap-1">
                                <span
                                    className="inline-block w-1.5 h-1.5 rounded-full"
                                    style={{
                                        backgroundColor: theme === 'dark' ? entry.bgColorDark : entry.bgColorLight
                                    }}
                                />
                                <span className="text-[12px]">{entry.label}</span>
                            </div>
                            <div className="text-[12px] self-end w-[53px]">
                                ${entry.value}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}