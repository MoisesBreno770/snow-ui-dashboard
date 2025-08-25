import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { useTheme } from "../../context/ThemeContext";

type ArrayTrafficByLocation = {
    name: string;
    value: number;
    colorLight: string;
    colorDark: string;
};

const trafficByLocation: ArrayTrafficByLocation[] = [
    { name: 'United States', value: 38.6, colorLight: '#1C1C1C', colorDark: '#C6C7F8' },
    { name: 'Canada', value: 22.5, colorLight: '#BAEDBD', colorDark: '#BAEDBD' },
    { name: 'Mexico', value: 30.8, colorLight: '#95A4FC', colorDark: '#95A4FC' },
    { name: 'Other', value: 8.1, colorLight: '#B1E3FF', colorDark: '#B1E3FF' },
];

export const TrafficByLocationChart = () => {
    const { theme } = useTheme();

    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full h-full flex flex-col gap-4">
            <p className="font-semibold text-sm">Traffic by Location</p>

            <div className="flex items-stretch gap-5 xl:gap-10 h-49 px-2.5 sm:px-[20px] w-full">
                <div className="w-[120px] h-[120px] self-center">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={trafficByLocation}
                                innerRadius="80%"
                                outerRadius="110%"
                                dataKey="value"
                                startAngle={90}
                                endAngle={-270}
                                paddingAngle={5}       // quase zero, só p/ dar leve separação
                                cornerRadius={4}        // cantos suaves
                                stroke="none"
                                isAnimationActive={true} // <--- aqui está a animação
                            >
                                {trafficByLocation.map((entry, index) => (
                                    <Cell
                                        key={`cell-${index}`}
                                        fill={theme === 'dark' ? entry.colorDark : entry.colorLight}
                                    />
                                ))}
                            </Pie>
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="flex flex-col self-center gap-3 basis-[50%]">
                    {trafficByLocation.map((entry, index) => (
                        <div key={index} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span
                                    className="inline-block w-1.5 h-1.5 rounded-full"
                                    style={{
                                        backgroundColor: theme === 'dark' ? entry.colorDark : entry.colorLight
                                    }}
                                />
                                <span className="text-[12px]">{entry.name}</span>
                            </div>
                            <span className="text-[12px]">{entry.value}%</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};
