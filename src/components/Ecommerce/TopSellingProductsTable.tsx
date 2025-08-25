type ArrayTopSellingProductsTable = {
    name: string;
    price: string;
    quantity: number;
    amount: string;
}

const topSellingProductsTable: ArrayTopSellingProductsTable[] = [
    { name: 'ASOS Ridley High Waist', price: '$79.49', quantity: 82, amount: '$6,518.18'},
    { name: 'Marco Lightweight Shirt', price: '$128.50', quantity: 37, amount: '$4,754.50'},
    { name: 'Half Sleeve  Shirt', price: '$39.99', quantity: 64, amount: '$2,559.36'},
    { name: 'Lightweight Jacket', price: '$20.00', quantity: 184, amount: '$6,518.18'},
    { name: 'Marco Shoes', price: '$79.49', quantity: 64, amount: '$1,965.81'},
]

export const TopSellingProductsTable = () => {
    return (
        <div className="bg-[#F7F9FB] dark:bg-white/5 rounded-2xl p-6 w-full flex flex-col gap-4 h-full">
            <p className="font-semibold text-sm">Top Selling Products</p>

            <div className="overflow-x-auto max-w-full">
                <table className="w-full text-[12px] text-left">
                    <thead className="border-b border-[#1C1C1C]/20 dark:border-[#FFFFFF]/20">
                        <tr className=" text-[#1C1C1C]/40 dark:text-white/40">
                            <th className="!font-normal pr-3 py-2 h-10">Name</th>
                            <th className="!font-normal px-3 py-2 h-10">Price</th>
                            <th className="!font-normal px-3 py-2 h-10">Quantity</th>
                            <th className="!font-normal px-3 py-2 h-10">Amount</th>
                        </tr>
                    </thead>
                    <tbody>
                        {topSellingProductsTable.map((item, index) => (
                            <tr key={index}>
                                <td className="pr-3 py-2 whitespace-nowrap h-10">{item.name}</td>
                                <td className="px-3 py-2 whitespace-nowrap h-10">{item.price}</td>
                                <td className="px-3 py-2 whitespace-nowrap h-10">{item.quantity}</td>
                                <td className="px-3 py-2 whitespace-nowrap h-10">{item.amount}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}