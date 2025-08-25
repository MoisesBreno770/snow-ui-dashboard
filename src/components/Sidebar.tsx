import { AiOutlineClose } from "react-icons/ai";
import { Logo } from "./Logo";
import { UserSaudationControl } from "./UserSaudationControl";
import { Link } from "react-router-dom";
import { NavbarSidebar } from "./NavbarSidebar";
import { useIsMobile } from "../hooks/useIsMobile";
import { NavbarRightbar } from "./NavbarRightbar";

interface SidebarProps {
    openClosedSidebar: boolean;
    onMenuClick: () => void;
}

export const Sidebar = ({ openClosedSidebar, onMenuClick }: SidebarProps) => {
    const mobile = useIsMobile();

    return (
        <aside className={`${openClosedSidebar ? 'w-[212px] p-4' : '!w-0 p-0 border-none'} flex flex-col gap-2
            fixed top-0 left-0 h-screen z-[100000] border border-[#1C1C1C]/10 dark:border-white/10
            bg-white dark:bg-[#1C1C1C] overflow-x-hidden overflow-y-auto transition-all ease-in-out duration-300`}
        >
            <article className="flex flex-col gap-1 pb-[12px]">
                <div className="flex items-center justify-between py-2">
                    <UserSaudationControl />
                    <AiOutlineClose className="block xl:hidden dark:text-white" onClick={onMenuClick} />
                </div>

                <nav className="flex flex-col gap-1 py-2">
                    <div className="flex items-center gap-2 text-sm">
                        <button className="cursor-pointer outline-none text-[#1C1C1C]/40 dark:text-white/40">Favorites</button>
                        <button className="cursor-pointer outline-none text-[#1C1C1C]/20 dark:text-white/20">Recently</button>
                    </div>
                    
                    <ul className="flex flex-col gap-1 text-sm">
                        <li><Link to='#' className="flex items-center gap-2 py-2"><div className="w-[6px] h-[6px] rounded-full bg-[#1C1C1C]/10 dark:bg-white/10"></div><span>Overview</span></Link></li>
                        <li><Link to='#' className="flex items-center gap-2 py-2"><div className="w-[6px] h-[6px] rounded-full bg-[#1C1C1C]/10 dark:bg-white/10"></div><span>Projects</span></Link></li>
                    </ul>
                </nav>
            </article>

            <NavbarSidebar />

            {mobile && <NavbarRightbar />}
            
            <article className="mt-auto">
                <Logo />
            </article>
        </aside>
    )
}