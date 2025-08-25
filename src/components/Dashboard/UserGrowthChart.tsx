import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { useState } from 'react';
import IconDotThisYear from '../../assets/images/icons/dotThisYear.svg?react';
import IconDotThisYearDark from '../../assets/images/icons/dotThisYearDark.svg?react';
import IconDotLastYear from '../../assets/images/icons/dotLastYear.svg?react';
import IconDotLastYearDark from '../../assets/images/icons/dotLastYearDark.svg?react';
import { useTheme } from '../../context/ThemeContext';

const datasets = {
    users: [
        { name: 'Jan', thisYear: 12_000_000, lastYear: 8_000_000 },
        { name: 'Feb', thisYear: 10_000_000, lastYear: 15_000_000 },
        { name: 'Mar', thisYear: 9_000_000, lastYear: 18_256_598 },
        { name: 'Apr', thisYear: 12_000_000, lastYear: 14_000_000 },
        { name: 'May', thisYear: 17_000_000, lastYear: 12_000_000 },
        { name: 'Jun', thisYear: 22_000_000, lastYear: 18_000_000 },
        { name: 'Jul', thisYear: 23_000_000, lastYear: 22_000_000 }
    ],
    projects: [
        { name: 'Jan', thisYear: 1_200, lastYear: 800 },
        { name: 'Feb', thisYear: 1_000, lastYear: 1_500 },
        { name: 'Mar', thisYear: 900, lastYear: 1_826 },
        { name: 'Apr', thisYear: 1_200, lastYear: 1_400 },
        { name: 'May', thisYear: 1_700, lastYear: 1_200 },
        { name: 'Jun', thisYear: 2_200, lastYear: 1_800 },
        { name: 'Jul', thisYear: 2_300, lastYear: 2_200 }
    ],
    status: [
        { name: 'Jan', thisYear: 60, lastYear: 75 },
        { name: 'Feb', thisYear: 65, lastYear: 70 },
        { name: 'Mar', thisYear: 63, lastYear: 80 },
        { name: 'Apr', thisYear: 70, lastYear: 78 },
        { name: 'May', thisYear: 78, lastYear: 76 },
        { name: 'Jun', thisYear: 82, lastYear: 85 },
        { name: 'Jul', thisYear: 85, lastYear: 90 }
    ]
};

const formatValue = (key: string, value: number) => {
    if (key === 'users') {
        return value === 0 ? '0' : `${(value / 1_000_000).toFixed(0)}M`;
    }
    if (key === 'projects') return value.toString();
    if (key === 'status') return `${value}%`;
    return value.toString();
};

const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
        const value = payload[0].value;
        return (
            <div className="bg-[#1C1C1C]/80 text-white text-sm rounded px-3 py-1 shadow">
                {Number(value).toLocaleString()}
            </div>
        );
    }
    return null;
};

export const UserGrowthChart = () => {
    const { theme } = useTheme();

    const IconThisYearDot = theme === 'dark' ? IconDotThisYearDark : IconDotThisYear;
    const IconLastYear = theme === 'dark' ? IconDotLastYearDark : IconDotLastYear;

    const [activeTab, setActiveTab] = useState<'users' | 'projects' | 'status'>('users');

    const data = datasets[activeTab];
    const yDomain = activeTab === 'users' ? [0, 30_000_000] : activeTab === 'projects' ? [0, 3000] : [0, 100];

    const mid = Math.floor(data.length / 1.3);

    const transformedData = data.map((entry, index) => ({
        ...entry,
        thisYearSolid: index < mid ? entry.thisYear : null,
        thisYearDashed: index >= mid - 1 ? entry.thisYear : null,
    }));

    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full flex flex-col gap-4">
            <div className="flex flex-col xl:flex-row xl:items-center gap-4 text-sm">
                <div className='flex items-center gap-4'>
                    {['users', 'projects', 'status'].map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab as any)}
                            className={`cursor-pointer  transition-colors duration-200 ${activeTab === tab ? 'text-[#1C1C1C] font-semibold dark:text-[#FFFFFF]' : 'text-[#1C1C1C]/40 dark:text-white/40'
                                }`}
                        >
                            {tab === 'users' ? 'Total Users' : tab === 'projects' ? 'Total Projects' : 'Operating Status'}
                        </button>
                    ))}
                </div>

                <p className='hidden xl:inline text-sm text-[#1C1C1C]/20 dark:text-white/20'>|</p>

                <div className='flex items-center gap-4 text-sm text-[#1C1C1C] dark:text-white'>
                    <div className='flex items-center py-[2px] pl-1 pr-2'>
                        <IconThisYearDot />
                        <span>This Year</span>
                    </div>

                    <div className='flex items-center py-[2px] pl-1 pr-2'>
                        <IconLastYear />
                        <span>Last Year</span>
                    </div>
                </div>

                <div></div>
            </div>

            <div className="relative w-full h-[244px]">
                {theme === 'dark' && (
                    <>
                        <div className="absolute left-[160px] top-[90px] w-20 sm:w-[160px] h-[10px] rounded-full bg-[#A8C5DA] opacity-40 blur-[15px] pointer-events-none z-10" />
                        <div className="absolute left-[460px] top-[50px] w-20 sm:w-[100px] h-[10px] rounded-full bg-[#C6C7F8] opacity-20 blur-[40px] pointer-events-none z-10" />
                    </>
                )}

                <ResponsiveContainer width="100%" height={244}>
                    <LineChart data={transformedData}>
                        {theme === 'dark' && (
                            <CartesianGrid stroke="#FFFFFF0D" vertical={false} />
                        )}
                        <XAxis
                            dataKey="name"
                            axisLine={true}
                            stroke={theme === 'dark' ? '#FFFFFF33' : '#1C1C1C33'}
                            tickLine={false}
                            padding={{ right: 20, left: 20 }}
                            dy={10}
                            tick={{
                                fill: theme === 'dark' ? '#FFFFFF66' : '#1C1C1C66',
                                fontSize: 12
                            }}
                        />
                        <YAxis
                            domain={yDomain}
                            axisLine={false}
                            tickLine={false}
                            width={35}
                            {...(activeTab === 'users'
                                ? { ticks: [0, 10_000_000, 20_000_000, 30_000_000] }
                                : {})}
                            tick={{
                                fill: theme === 'dark' ? '#FFFFFF66' : '#1C1C1C66',
                                fontSize: 12
                            }}
                            tickFormatter={(v) => formatValue(activeTab, v)}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={false}/>
                        <Line
                            type="monotone"
                            dataKey="lastYear"
                            stroke={theme === 'dark' ? '#A8C5DA' : '#A8C5DA'}
                            strokeWidth={3}
                            name="Last year"
                            isAnimationActive={false}
                            dot={(props) => {
                                const { cx, cy, index } = props;
                                if (index === 2) {
                                    return (
                                        <circle
                                            cx={cx}
                                            cy={cy}
                                            r={4}
                                            fill="#8884d8"
                                            stroke="#fff"
                                            strokeWidth={2}
                                        />
                                    );
                                }
                                return <></>;
                            }}
                        />
                        <Line
                            type="monotone"
                            dataKey="thisYearSolid"
                            stroke={theme === 'dark' ? '#C6C7F8' : '#1C1C1C'}
                            strokeWidth={3}
                            dot={false}
                            name="This year"
                        />
                        <Line
                            type="monotone"
                            dataKey="thisYearDashed"
                            stroke={theme === 'dark' ? '#C6C7F8' : '#1C1C1C'}
                            strokeDasharray="5 5"
                            strokeWidth={3}
                            dot={false}
                            legendType="none"
                            activeDot={false}
                        />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
