import IconArrowRise from '../../assets/images/icons/arrowRise.svg?react';
import IconArrowFall from '../../assets/images/icons/arrowFall.svg?react';

type ArrayOverviewUser = {
    label: string;
    value: string;
    percentage: number;
}

const overviewUser: ArrayOverviewUser[] = [
    { label: 'Views', value: '721K', percentage: -11.02 },
    { label: 'Visits', value: '367K', percentage: -0.03 },
    { label: 'New Users', value: '1,156', percentage: +15.03 },
    { label: 'Active Users', value: '239K', percentage: -6.08 },
];

export const OverviewUsers = () => {
    return (
        <article className='grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-7'>
            {overviewUser.map((over, index) => (
                <div key={index} className={`flex flex-col gap-2 text-[#1C1C1C] !dark:text-[#1C1C1C] p-6 rounded-2xl h-[112px] ${index % 2 === 0 ? 'bg-[#E3F5FF]' : 'bg-[#E5ECF6]'}`}>
                    <p className='font-semibold text-sm'>{over.label}</p>
                    <div className='flex items-center justify-between'>
                        <p className='font-semibold text-2xl'>{over.value}</p>
                        <div className='flex items-center'>
                            <p className='text-[12px]'>{over.percentage}%</p>
                            {over.percentage < 0 ? (
                                <IconArrowFall />
                            ): (
                                <IconArrowRise />
                            )}
                        </div>
                    </div>
                </div>
            ))}
        </article>
    )
}