import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, CartesianGrid } from 'recharts';
import IconDotCurrentWeek from '../../assets/images/icons/dotThisYear.svg?react';
import IconDotCurrentWeekDark from '../../assets/images/icons/dotThisYearDark.svg?react';
import IconDotPreviousWeek from '../../assets/images/icons/dotLastYear.svg?react';
import IconDotPreviousWeekDark from '../../assets/images/icons/dotLastYearDark.svg?react';
import { useTheme } from '../../context/ThemeContext';

const datasets = {
    revenue: [
        { name: 'Jan', currentWeek: 12_000_000, previousWeek: 8_000_000 },
        { name: 'Feb', currentWeek: 10_000_000, previousWeek: 15_000_000 },
        { name: 'Mar', currentWeek: 9_000_000, previousWeek: 18_256_598 },
        { name: 'Apr', currentWeek: 12_000_000, previousWeek: 14_000_000 },
        { name: 'May', currentWeek: 17_000_000, previousWeek: 12_000_000 },
        { name: 'Jun', currentWeek: 22_000_000, previousWeek: 18_000_000 },
        { name: 'Jul', currentWeek: 23_000_000, previousWeek: 22_000_000 }
    ],
};

export const RevenueLineChart = () => {
    const { theme } = useTheme();

    const IconCurrentWeekDot = theme === 'dark' ? IconDotCurrentWeekDark : IconDotCurrentWeek;
    const IconPreviousWeekDot = theme === 'dark' ? IconDotPreviousWeekDark : IconDotPreviousWeek;

    const data = datasets['revenue'];
    const yDomain = [0, 30_000_000];

    const mid = Math.floor(data.length / 1.3);

    const transformedData = data.map((entry, index) => ({
        ...entry,
        currentWeekSolid: index < mid ? entry.currentWeek : null,
        currentWeekDashed: index >= mid - 1 ? entry.currentWeek : null,
    }));

    const yAxisTickFormatter = (value: number): string => {
        if (value === 0) return '0';
        return `${(value / 1_000_000).toFixed(1).replace(/\.0$/, '')}M`;
    };

    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full flex flex-col gap-4">
            <div className="flex flex-col xl:flex-row xl:items-center gap-4 text-sm">
                <p className="font-semibold">
                    Revenue
                </p>

                <p className='hidden xl:inline text-sm text-[#1C1C1C]/20 dark:text-white/20'>|</p>

                <div className='flex flex-col sm:flex-row sm:items-center gap-4 text-sm text-[#1C1C1C] dark:text-white'>
                    <div className='flex items-center py-[2px] pl-0 pr-0 sm:pl-1 sm:pr-2'>
                        <IconCurrentWeekDot />
                        <div className='flex items-center gap-2 text-sm'>
                            <span>Current Week</span>
                            <span className='font-semibold'>$58,211</span>
                        </div>
                    </div>

                    <div className='flex items-center py-[2px] pl-0 pr-0 sm:pl-1 sm:pr-2'>
                        <IconPreviousWeekDot />
                        <div className='flex items-center gap-2 text-sm'>
                            <span>Previous Week</span>
                            <span className='font-semibold'>$68,768</span>
                        </div>
                    </div>
                </div>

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
                            type='number'
                            domain={yDomain}
                            axisLine={false}
                            tickLine={false}
                            width={30}
                            ticks={[0, 10_000_000, 20_000_000, 30_000_000]}
                            tick={{
                                fill: theme === 'dark' ? '#FFFFFF66' : '#1C1C1C66',
                                fontSize: 12
                            }}
                            tickFormatter={yAxisTickFormatter}
                        />
                        <Line
                            type="monotone"
                            dataKey="previousWeek"
                            stroke={theme === 'dark' ? '#A8C5DA' : '#A8C5DA'}
                            strokeWidth={3}
                            name="Last year"
                            isAnimationActive={false}
                            dot={false}
                        />
                        <Line
                            type="monotone"
                            dataKey="currentWeekSolid"
                            stroke={theme === 'dark' ? '#C6C7F8' : '#1C1C1C'}
                            strokeWidth={3}
                            dot={false}
                            name="This year"
                        />
                        <Line
                            type="monotone"
                            dataKey="currentWeekDashed"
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
