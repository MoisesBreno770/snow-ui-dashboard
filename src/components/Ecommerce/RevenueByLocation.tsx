import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import { useTheme } from "../../context/ThemeContext";

const geoUrl =
    "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const data: {
    city: string;
    revenue: number;
    coordinates: [number, number];
}[] = [
        { city: "New York", revenue: 72000, coordinates: [-74.006, 40.7128] },
        { city: "San Francisco", revenue: 39000, coordinates: [-122.4194, 37.7749] },
        { city: "Sydney", revenue: 25000, coordinates: [151.2093, -33.8688] },
        { city: "Singapore", revenue: 61000, coordinates: [103.8198, 1.3521] },
    ];

export const RevenueByLocation = () => {
    const { theme } = useTheme();

    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full flex flex-col gap-4 h-full">
            <p className="text-sm font-semibold">Revenue by Location</p>
            <ComposableMap
                projectionConfig={{ scale: 150, center: [40, 15], }}
                height={80}
                width={700}
                className="w-full h-[180px] xl:h-[80px]"
            >
                <Geographies geography={geoUrl}>
                    {({ geographies }) =>
                        geographies.map((geo) => (
                            <Geography
                                key={geo.rsmKey}
                                geography={geo}
                                fill={theme === 'dark' ? '#A8C5DA80' : '#A8C5DA'}
                                stroke={theme === 'dark' ? '#1C1C1C' : '#D9D9D9'}
                                strokeWidth={0.25}
                            />
                        ))
                    }
                </Geographies>
                {data.map(({ coordinates }, i) => (
                    <Marker key={i} coordinates={coordinates}>
                        <circle
                            r={8}
                            fill={theme === 'dark' ? '#C6C7F8' : '#1C1C1C'}
                            stroke={theme === 'dark' ? '#C6C7F8' : '#1C1C1C'}
                            strokeWidth={8}
                            className="animate-pulse"
                        />
                    </Marker>
                ))}
            </ComposableMap>


            {data.map(({ city, revenue }) => (
                <div key={city} className="flex flex-col gap-1 w-full">
                    <div className="flex items-center gap-1 text-[12px]">
                        <span>{city}</span>
                        <span>{Math.round(revenue / 1000)}K</span>
                    </div>
                    <div className="w-full !h-[2px] bg-[#A8C5DA]/20 rounded-[80px]">
                        <div
                            className="!h-[2px] bg-[#A8C5DA] rounded-[80px]"
                            style={{ width: `${(revenue / 1000)}%` }}
                        />
                    </div>
                </div>
            ))}
        </div>
    );
};
