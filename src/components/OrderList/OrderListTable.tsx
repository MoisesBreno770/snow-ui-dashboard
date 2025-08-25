import { useState } from 'react';
import IconCalendarBlank from '../../assets/images/icons/calendarBlank.svg?react';
import IconDotsThree from '../../assets/images/icons/dotsThreeOutline.svg?react';
import IconVectorCheck from '../../assets/images/icons/vectorCheck.svg?react';
import IconArrowLineLeft from '../../assets/images/icons/arrowLineLeft.svg?react';
import IconArrowLineRight from '../../assets/images/icons/arrowLineRight.svg?react';
import { orderList } from '../../data/orderList';

const ITEMS_PER_PAGE = 10;

export const OrderListTable = () => {
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(orderList.length / ITEMS_PER_PAGE);

    const paginatedOrders = orderList.slice(
        (currentPage - 1) * ITEMS_PER_PAGE,
        currentPage * ITEMS_PER_PAGE
    );

    const currentPageKeys = paginatedOrders.map((order, index) => `${order.orderId}-${index}`);

    const isAllSelected = currentPageKeys.every(key => selectedIds.includes(key));

    const handleSelect = (uniqueKey: string) => {
        setSelectedIds((prevSelected) =>
            prevSelected.includes(uniqueKey)
                ? prevSelected.filter((id) => id !== uniqueKey)
                : [...prevSelected, uniqueKey]
        );
    };

    const handleSelectAll = () => {
        if (isAllSelected) {
            setSelectedIds((prevSelected) =>
                prevSelected.filter(id => !currentPageKeys.includes(id))
            );
        } else {
            setSelectedIds((prevSelected) => {
                const newSelected = [...prevSelected];
                currentPageKeys.forEach(key => {
                    if (!newSelected.includes(key)) newSelected.push(key);
                });
                return newSelected;
            });
        }
    };

    const handlePageChange = (newPage: number) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    return (
        <article className="overflow-x-auto max-w-full flex flex-col gap-3">
            <table className="text-[12px] text-left w-full">
                <thead className="border-b border-[#1C1C1C]/20 dark:border-white/20">
                    <tr>
                        <th className="py-2 !font-normal">
                            <button
                                onClick={handleSelectAll}
                                className={`w-4 h-4 rounded-[4px] border border-[#1C1C1C]/20 dark:border-white/20 
                                flex items-center justify-center cursor-pointer 
                                ${isAllSelected ? 'bg-[#1C1C1C] dark:bg-[#C6C7F8]' : 'bg-transparent'}`}
                                aria-label="Select all"
                            >
                                {isAllSelected && <IconVectorCheck className="text-white dark:text-[#1C1C1C]" />}
                            </button>
                        </th>
                        <th className="px-3 py-2 text-[#1C1C1C]/40 dark:text-white/40">Order ID</th>
                        <th className="px-3 py-2 text-[#1C1C1C]/40 dark:text-white/40">User</th>
                        <th className="px-3 py-2 text-[#1C1C1C]/40 dark:text-white/40">Project</th>
                        <th className="px-3 py-2 text-[#1C1C1C]/40 dark:text-white/40">Address</th>
                        <th className="px-3 py-2 text-[#1C1C1C]/40 dark:text-white/40">Date</th>
                        <th className="px-3 py-2 text-[#1C1C1C]/40 dark:text-white/40">Status</th>
                        <th className="px-3 py-2"></th>
                    </tr>
                </thead>
                <tbody>
                    {paginatedOrders.map((order, index) => {
                        const uniqueKey = `${order.orderId}-${index}`;
                        const isChecked = selectedIds.includes(uniqueKey);

                        return (
                            <tr key={uniqueKey} className="border-b border-[#1C1C1C]/5 dark:border-[#FFFFFF]/5">
                                <td className="py-2">
                                    <button
                                        onClick={() => handleSelect(uniqueKey)}
                                        className={`w-4 h-4 rounded-[4px] border border-[#1C1C1C]/20 dark:border-white/20 
                                        flex items-center justify-center cursor-pointer
                                        ${isChecked ? 'bg-[#1C1C1C] dark:bg-[#C6C7F8]' : 'bg-transparent'}`}
                                        aria-label={`Select ${order.orderId}`}
                                    >
                                        {isChecked && <IconVectorCheck className="text-white dark:text-[#1C1C1C]" />}
                                    </button>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap">{order.orderId}</td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <img src={order.userInfo.icon} alt={order.userInfo.name} className="w-6 h-6 rounded-full" />
                                        <span>{order.userInfo.name}</span>
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap">{order.project}</td>
                                <td className="px-3 py-2 whitespace-nowrap">{order.address}</td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className="flex items-center gap-2">
                                        <IconCalendarBlank fill="none" />
                                        {order.date}
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <div className='flex items-center gap-1.5'>
                                        <span className={`w-1.5 h-1.5 rounded-full ${order.status === 'In Progress' ? 'bg-[#95A4FC]'
                                                : order.status === 'Complete' ? 'bg-[#A1E3CB]'
                                                    : order.status === 'Pending' ? 'bg-[#B1E3FF]'
                                                        : order.status === 'Approved' ? 'bg-[#FFE999]'
                                                            : 'bg-[#1C1C1C]/40 dark:bg-white/40'}`}>
                                        </span>
                                        <span className={`${order.status === 'In Progress' ? 'text-[#8A8CD9]'
                                                : order.status === 'Complete' ? 'text-[#4AA785]'
                                                    : order.status === 'Pending' ? 'text-[#59A8D4]'
                                                        : order.status === 'Approved' ? 'text-[#FFC555]'
                                                            : 'text-[#1C1C1C]/40 dark:text-white/40'}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-3 py-2 whitespace-nowrap">
                                    <IconDotsThree className="cursor-pointer" />
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <div className="self-end flex items-center gap-2 flex-wrap">
                <button
                    onClick={() => handlePageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="cursor-pointer disabled:opacity-50 flex items-center justify-center px-2 py-1"
                >
                    <IconArrowLineLeft fill='none' className='w-5 h-5'/>
                </button>

                {Array.from({ length: totalPages }, (_, index) => {
                    const pageNum = index + 1;
                    const isActive = currentPage === pageNum;

                    return (
                        <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`cursor-pointer w-7 h-7 flex items-center justify-center px-2 py-1 text-sm ${isActive ? 'bg-[#1C1C1C]/5 dark:bg-white/5 rounded-[8px]' : 'bg-transparent'}`}
                        >
                            {pageNum}
                        </button>
                    );
                })}

                <button
                    onClick={() => handlePageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="cursor-pointer disabled:opacity-50 flex items-center justify-center px-2 py-1"
                >
                    <IconArrowLineRight fill='none' className='w-5 h-5'/>
                </button>
            </div>

        </article>
    );
};
