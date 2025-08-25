import IconAdd from '../../assets/images/icons/add.svg?react';
import IconFunnelSimple from '../../assets/images/icons/funnelSimple.svg?react';
import IconArrowsDownUp from '../../assets/images/icons/arrowsDownUp.svg?react'
import { SearchbarOrderList } from './SearchbarOrderList';
import { OrderListTable } from './OrderListTable';

export const OrderListTableWrapper = () => {
    return (
        <section className="flex flex-col gap-3">
            <article className="flex items-center justify-between h-[44px] bg-[#F7F9FB] dark:bg-[#FFFFFF]/5 rounded-[8px] px-2 py-1">
                <div className='flex items-center gap-2'>
                    <button className='cursor-pointer flex items-center justify-center outline-none p-1'>
                        <IconAdd />
                    </button>

                    <button className='cursor-pointer flex items-center justify-center outline-none p-1'>
                        <IconFunnelSimple />
                    </button>

                    <button className='cursor-pointer flex items-center justify-center outline-none p-1'>
                        <IconArrowsDownUp />
                    </button>
                </div>
                <SearchbarOrderList />
            </article>

            <OrderListTable />
        </section>
    )
}