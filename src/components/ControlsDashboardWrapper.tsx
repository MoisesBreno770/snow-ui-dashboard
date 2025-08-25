import IconSidebar from '../assets/images/icons/sidebar.svg?react';
import IconRightbar from '../assets/images/icons/sidebar.svg?react';
import IconStar from '../assets/images/icons/star.svg?react';
import IconSun from '../assets/images/icons/sun.svg?react';
import IconClockCounter from '../assets/images/icons/clockCounter.svg?react'
import IconBell from '../assets/images/icons/bell.svg?react'
import { Searchbar } from './Searchbar';
import { useTheme } from '../context/ThemeContext';

interface ControlsDashboardWrapperProps {
    isWidthMain: number | null;
    onSidebar: () => void;
    onRightbar: () => void;
}

export const ControlsDashboardWrapper = ({ isWidthMain, onSidebar, onRightbar }: ControlsDashboardWrapperProps) => {
    const { toggleTheme } = useTheme();

    return (
        <div style={{ width: `${isWidthMain}px` }}
            className="bg-[#FFFFFF] dark:bg-[#1C1C1C] z-[1000] fixed top-0  flex flex-col xl:flex-row xl:items-center gap-5 xl:gap-0 justify-between border-b border-[#1C1C1C]/10 py-[20px] p-7"
        >
            <article className='flex items-center gap-2'>
                <div className='flex items-center gap-2'>
                    <IconSidebar fill='none' className='cursor-pointer' onClick={onSidebar}/>
                    <IconStar fill='none' className='cursor-pointer' />
                </div>

                <div className='flex items-center gap-2'>
                    <button className='cursor-pointer outline-none text-sm text-[#1C1C1C]/40 dark:text-[#FFFFFF]/40'>Dashboards</button>
                    <p className='text-sm text-[#1C1C1C]/20 dark:text-white/20'>/</p>
                    <button className='cursor-pointer outline-none text-sm text-[#1C1C1C] dark:text-[#FFFFFF]'>Default</button>
                </div>
            </article>

            <article className='flex justify-between xl:justify-start items-center gap-[10px] xl:gap-[20px]'>
                <div>
                    <Searchbar />
                </div>

                <div className='flex items-center gap-2'>
                    <IconSun fill='none' className='cursor-pointer' onClick={toggleTheme}/>
                    <IconClockCounter fill='none' className='cursor-pointer' />
                    <IconBell fill='none' className='cursor-pointer' />
                    <IconRightbar fill='none' className='cursor-pointer hidden xl:flex' onClick={onRightbar}/>
                </div>
            </article>
        </div>
    )
}