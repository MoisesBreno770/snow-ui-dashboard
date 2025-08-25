type ArrayTrafficByWebsite = {
    label: string;
    percentage: number;
}

const trafficByWebsite: ArrayTrafficByWebsite[] = [
    { label: 'Google', percentage: 100 },
    { label: 'Youtube', percentage: 50 },
    { label: 'Instagram', percentage: 80 },
    { label: 'Pinterest', percentage: 40 },
    { label: 'Facebook', percentage: 70 },
    { label: 'Twitter', percentage: 60 },
    { label: 'Tumblr', percentage: 67 }
];

export const TrafficByWebsite = () => {
    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full h-full flex flex-col gap-4">
            <p className="font-semibold text-sm">Traffic By Website</p>

            <div className="flex flex-col gap-4 justify-between h-full">
                {trafficByWebsite.map((traffic, index) => (
                    <div key={index} className="flex items-center gap-4">
                        <p className="text-[12px] w-30">{traffic.label}</p>
                        <div className="h-[6px] w-full rounded-[80px]">
                            <div style={{ width: `${traffic.percentage}%`}} className={`h-[6px] rounded-[80px] 
                                ${traffic.label === 'Instagram' ? 'bg-[#1C1C1C] dark:bg-[#C6C7F8]' : 'bg-[#1C1C1C]/10 dark:bg-white/10'}`}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}