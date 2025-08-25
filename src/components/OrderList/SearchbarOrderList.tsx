import IconSearch from '../../assets/images/icons/search.svg?react';

export const SearchbarOrderList = () => {

    return (
        <div className="flex items-center gap-2 bg-[#FFFFFF]/40 dark:bg-[#1C1C1C]/40 text-[#1C1C1C]/20 dark:text-white/20 border border-[#1C1C1C]/10 dark:border-[#FFFFFF]/10 px-2 py-1 rounded-lg w-full xl:w-[160px]">
            <div className='flex items-center gap-1'>
                <IconSearch fill='none' className='cursor-pointer'/>
                <input
                    type="search"
                    name="search"
                    id="search"
                    placeholder='Search'
                    className='outline-none text-sm bg-transparent w-full'
                />
            </div>
        </div>
    )
}