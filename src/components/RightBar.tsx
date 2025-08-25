import { NavbarRightbar } from "./NavbarRightbar";

interface RightbarProps {
    isOpenClosedRightbar: boolean;
}

export const Rightbar = ({ isOpenClosedRightbar }: RightbarProps) => {
    return (
        <aside className={`${isOpenClosedRightbar ? 'w-[280px] p-4 border-l border-[#1C1C1C]/10 dark:border-white/10' 
        : 'w-0 p-0 border-0'} z-[100000] fixed top-0 right-0 h-screen flex flex-col gap-4 overflow-x-hidden
        overflow-y-auto bg-white dark:bg-[#1C1C1C] transition-all ease-in-out duration-300
        `}>
            <NavbarRightbar />
        </aside>
    )
}