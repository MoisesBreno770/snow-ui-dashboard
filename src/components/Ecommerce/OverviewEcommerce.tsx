import IconArrowRise from '../../assets/images/icons/arrowRise.svg?react';
import IconArrowFall from '../../assets/images/icons/arrowFall.svg?react';

type ArrayOverviewEcommerce = {
    label: string;
    value: string;
    percentage: number;
}

const overviewUser: ArrayOverviewEcommerce[] = [
    { label: 'Customers', value: '3,781', percentage: +11.01 },
    { label: 'Orders', value: '1,219', percentage: -0.03 },
    { label: 'Revenue', value: '$695', percentage: +15.03 },
    { label: 'Growth', value: '30.1%', percentage: -6.08 },
];

export const OverviewEcommerce = () => {
    return (
        <article className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-2 gap-7'>
            {overviewUser.map((over, index) => (
                <div key={index} className={`flex flex-col gap-2 text-[#1C1C1C] p-6 rounded-2xl h-[112px] ${index === 0 || index === overviewUser.length - 1
                    ? 'bg-[#E3F5FF] dark:bg-[#E3F5FF] text-[#1C1C1C]'
                    : 'bg-[#F7F9FB] dark:bg-white/5 text-[#1C1C1C] dark:text-[#FFFFFF]'}
                `}>
                    <p className='font-semibold text-sm'>{over.label}
                    </p>

                    <div className='flex items-center justify-between'>
                        <p className={`font-semibold text-2xl`}>{over.value}</p>
                        <div className='flex items-center'>
                            <p className='text-[12px]'>{over.percentage}%</p>
                            {over.percentage < 0 ? (
                                <IconArrowFall />
                            ) : (
                                <IconArrowRise />
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </article>
    )
}