import { useEffect, useRef, useState, type ReactNode } from "react"
import { Sidebar } from "./components/Sidebar"
import { useIsMobile } from "./hooks/useIsMobile";
import { ControlsDashboardWrapper } from './components/ControlsDashboardWrapper'
import { Rightbar } from "./components/RightBar";

interface LayoutProps {
    children?: ReactNode;
}

export const Layout = ({ children }: LayoutProps) => {
    const isMobile = useIsMobile();
    const [isOpenClosedSidebar, setIsOpenClosedSidebar] = useState<boolean>(false);
    const [isOpenClosedRightbar, setIsOpenClosedRightbar] = useState<boolean>(false);
    const mainRef = useRef<HTMLElement | null>(null);
    const [widthMain, setWidthMain] = useState<number | null>(null);

    useEffect(() => {
        const handleSidebar = () => {

            if (isMobile) {
                setIsOpenClosedSidebar(false);
            } else {
                setIsOpenClosedSidebar(true);
            }
        }

        const handleRightbar = () => {

            if (isMobile) {
                setIsOpenClosedRightbar(false);
            } else {
                setIsOpenClosedRightbar(true);
            }
        }

        handleSidebar();
        handleRightbar();

    }, [isMobile]);

    useEffect(() => {
        const main = mainRef.current;
        if (!main) return;

        const observer = new ResizeObserver((entries) => {
            for (const entry of entries) {
                if (entry.contentRect) {
                    setWidthMain(entry.contentRect.width);
                }
            }
        });

        observer.observe(main);

        return () => observer.disconnect();
    }, []);

    const toggleSidebar = () => {
        setIsOpenClosedSidebar((prev) => !prev);
    }

    const toggleRightbar = () => {
        setIsOpenClosedRightbar((prev) => !prev);
    }

    return (
        <>
            <Sidebar openClosedSidebar={isOpenClosedSidebar} onMenuClick={toggleSidebar} />

            <main ref={mainRef} className={`${isOpenClosedSidebar ? 'ml-0 xl:ml-[212px]' : 'ml-0'} ${isOpenClosedRightbar ? 'mr-0 xl:mr-[280px]' : 'mr-0'} 
            z-[1000000] overflow-x-hidden`}>
                <ControlsDashboardWrapper isWidthMain={widthMain} onSidebar={toggleSidebar} onRightbar={toggleRightbar} />
                <section className="flex flex-col gap-7 mt-30 xl:mt-24 px-7 pb-7">
                    {children}
                </section>
            </main>

            <Rightbar isOpenClosedRightbar={isOpenClosedRightbar} />
        </>
    )
}