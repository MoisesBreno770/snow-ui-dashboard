import IconSearch from '../assets/images/icons/search.svg?react';

export const Searchbar = () => {

    return (
        <div className="flex items-center gap-2 bg-[#1C1C1C]/5 dark:bg-[#FFFFFF]/10 text-[#1C1C1C]/20 dark:text-white/20 px-2 py-1 rounded-lg w-full xl:w-[160px]">
            <div className='flex items-center gap-1'>
                <IconSearch fill='none'/>
                <input
                    type="search"
                    name="search"
                    id="search"
                    placeholder='Search'
                    className='outline-none text-sm bg-transparent w-full'
                />
            </div>
            <span className='dark:text-white/20'>⌘/</span>
        </div>
    )
}