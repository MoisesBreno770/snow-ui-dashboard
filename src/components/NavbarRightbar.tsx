import IconBugButtle from '../assets/images/icons/bugBeetle.svg?react';
import IconUser from '../assets/images/icons/user.svg?react';
import IconBroadcast from '../assets/images/icons/broadcast.svg?react';
import IconChanged from '../assets/images/icons/changed.svg?react';
import IconReleased from '../assets/images/icons/released.svg?react';
import IconSubmitted from '../assets/images/icons/submitted.svg?react';
import IconModified from '../assets/images/icons/modified.svg?react';
import IconDeleted from '../assets/images/icons/deleted.svg?react';
import imgProfileNatali from '../assets/images/avatars/natali.png';
import imgProfileDrew from '../assets/images/avatars/drew.png';
import imgProfileAndi from '../assets/images/avatars/andi.png';
import imgProfileKoray from '../assets/images/avatars/koray.png';
import imgProfileKate from '../assets/images/avatars/kate.png';
import imgProfileMelody from '../assets/images/avatars/melody.png';
import type { SVGProps } from 'react';
import { Link } from 'react-router-dom';

type IconType = React.ComponentType<SVGProps<SVGSVGElement>> | string;

type ArrayNavbarRightbar = {
    icon: IconType;
    span: string;
    value?: string;
};

type NavbarSidebar = {
    Notifications: ArrayNavbarRightbar[];
    Activities: ArrayNavbarRightbar[];
    Contacts: ArrayNavbarRightbar[];
};

const navbarRightbar: NavbarSidebar = {
    Notifications: [
        { icon: IconBugButtle, span: 'You fixed a bug.', value: 'Just now' },
        { icon: IconUser, span: 'New user registered.', value: '59 minutes ago' },
        { icon: IconBugButtle, span: 'You fixed a bug.', value: '12 hours ago' },
        { icon: IconBroadcast, span: 'Andi Lane subscribed to you.', value: 'Today, 11:59 AM' },
    ],
    Activities: [
        { icon: IconChanged, span: 'Changed the style.', value: 'Just now' },
        { icon: IconReleased, span: 'Released a new version.', value: '59 minutes ago' },
        { icon: IconSubmitted, span: 'Submitted a bug.', value: '12 hours ago' },
        { icon: IconModified, span: 'Modified A data in Page X.', value: 'Today, 11:59 AM' },
        { icon: IconDeleted, span: 'Deleted a page in Project X.', value: 'Feb 2, 2025' },
    ],
    Contacts: [
        { icon: imgProfileNatali, span: 'Natali Craig' },
        { icon: imgProfileDrew, span: 'Drew Cano' },
        { icon: imgProfileAndi, span: 'Andi Lane' },
        { icon: imgProfileKoray, span: 'Koray Okumus' },
        { icon: imgProfileKate, span: 'Kate Morrison' },
        { icon: imgProfileMelody, span: 'Melody Macy' },
    ],
};

export const NavbarRightbar = () => {
    return (
        <>
            {Object.entries(navbarRightbar).map(([category, items]) => (
                <nav
                    key={category}
                    aria-label={`${category.charAt(0).toUpperCase() + category.slice(1)} Navigation Controls`}
                    className='flex flex-col gap-1'
                >
                    <p className='text-sm text-[#1C1C1C] dark:text-white py-2 px-1'>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                    </p>
                    <ul className='flex flex-col gap-1'>
                        {items.map((item, index) => (
                            <li
                                key={`${item.value}-${index}`}
                                className='flex flex-col gap-1'
                            >
                                <Link
                                    to={`#`}
                                    className={`flex ${category === 'Contacts' ? 'items-center' : 'items-start'} gap-2 p-2`}
                                >
                                    {typeof item.icon === 'string' ? (
                                        <img
                                            src={item.icon}
                                            alt={item.span}
                                            className='w-6 h-6'
                                        />
                                    ) : (
                                        <item.icon fill='none' />
                                    )}
                                    <div className='flex flex-col'>
                                        <span className='text-[12px] xl:text-sm'>
                                            {item.span}
                                        </span>
                                        <span className='text-[12px] text-[#1C1C1C]/40 dark:text-[#FFFFFF]/40'>{item.value}</span>
                                    </div>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            ))}
        </>
    );

}