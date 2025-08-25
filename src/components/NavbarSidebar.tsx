import IconChartPieSlice from '../assets/images/icons/chartPieSlice.svg?react'
import IconShoppingBag from '../assets/images/icons/shoppingBag.svg?react'
import IconFolder from '../assets/images/icons/folder.svg?react'
import IconBook from '../assets/images/icons/book.svg?react'
import IconIdentificationBadge from '../assets/images/icons/identificationBadge.svg?react'
import IconIdentificationBadgeAccount from '../assets/images/icons/identificationBadgeAccount.svg?react'
import IconUsersThree from '../assets/images/icons/usersThree.svg?react'
import IconNotebook from '../assets/images/icons/notebook.svg?react'
import IconChatsTearDrop from '../assets/images/icons/chatsTeardrop.svg?react'
import IconArrowRightSidebar from '../assets/images/icons/arrowRightSidebar.svg?react';
import { useState, type SVGProps } from 'react'
import { Link } from 'react-router-dom'

type ArraySubMenu = {
    span: string;
    link: string;
};

type ArrayNavbarSidebar = {
    icon: React.ComponentType<SVGProps<SVGSVGElement>>;
    span: string;
    link: string;
    subMenu?: ArraySubMenu[];
};

type NavbarSidebar = {
    Dashboards: ArrayNavbarSidebar[];
    Pages: ArrayNavbarSidebar[];
};

const navbarSidebar: NavbarSidebar = {
    Dashboards: [
        { icon: IconChartPieSlice, span: 'Default', link: 'default' },
        { icon: IconShoppingBag, span: 'Ecommerce', link: 'ecommerce' },
        { icon: IconFolder, span: 'Projects', link: 'projects' },
        { icon: IconBook, span: 'Online Courses', link: 'online-courses' },
    ],
    Pages: [
        {
            icon: IconIdentificationBadge,
            span: 'User Profile',
            subMenu: [
                { span: 'Overview', link: 'overview' },
                { span: 'Projects', link: 'projects' },
                { span: 'Campaigns', link: 'campaigns' },
                { span: 'Documents', link: 'documents' },
                { span: 'Followers', link: 'followers' },
            ],
            link: 'user-profile',
        },
        { icon: IconIdentificationBadgeAccount, span: 'Account', link: 'account' },
        { icon: IconUsersThree, span: 'Corporate', link: 'corporate' },
        { icon: IconNotebook, span: 'Blog', link: 'blog' },
        { icon: IconChatsTearDrop, span: 'Social', link: 'social' },
    ],
};

export const NavbarSidebar = () => {
    const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);

    const toggleSubMenu = (link: string) => {
        setOpenSubMenu((prev) => (prev === link ? null : link));
    };

    return (
        <>
            {Object.entries(navbarSidebar).map(([category, items]) => (
                <nav
                    key={category}
                    aria-label={`${category.charAt(0).toUpperCase() + category.slice(1)} Navigation`}
                    className='flex flex-col gap-2 pb-2'
                >
                    <p className='text-sm text-[#1C1C1C]/40 dark:text-white/40 py-1'>
                        {category.charAt(0).toUpperCase() + category.slice(1)}
                    </p>
                    <ul className='flex flex-col gap-1'>
                        {items.map((item) => (
                            <li
                                key={item.link}
                                className='flex flex-col gap-1'
                                onClick={() => toggleSubMenu(item.link)}
                            >
                                <div className='flex items-center gap-1 py-2 rounded-xl hover:bg-[#1C1C1C]/5 dark:bg-none'>
                                    <IconArrowRightSidebar
                                        className={`cursor-pointer transition-transform ${item.subMenu && openSubMenu === item.link ? 'rotate-90' : ''
                                            }`}
                                    />
                                    <Link
                                        to={`/${item.link}`}
                                        className='flex items-center gap-1 '
                                    >
                                        <item.icon />
                                        <span className='text-sm'>
                                            {item.span}
                                        </span>
                                    </Link>
                                </div>

                                {item.subMenu && openSubMenu === item.link && (
                                    <ul className='flex flex-col self-center gap-1'>
                                        {item.subMenu.map((sub) => (
                                            <li key={sub.link}>
                                                <Link to={`/${item.link}/${sub.link}`} className='flex text-sm py-2 rounded-xl'>
                                                    <span>{sub.span}</span>
                                                </Link>
                                            </li>
                                        ))}
                                    </ul>
                                )}
                            </li>
                        ))}
                    </ul>
                </nav>
            ))}
        </>
    );
}