import { toast } from 'react-toastify';

export function FavoriteItems({ product, onHandleDelte }) {
    const notify = () => toast("Item Remove from favourite list");

    return (
        <li className="flex items-start justify-between gap-5 p-4 lg:px-6 border-b border-[#DCE5F3]">
            <img className="lg:w-16 lg:h-16 w-14 h-14 rounded-md object-cover" src={product.image} alt={product.title} />

            <div className="text-sm flex flex-col h-12 justify-between">
                <p className='text-sm lg:text-base mb-1 lg:mb-0'>{product.title}</p>
                <div className="flex items-center gap-5">
                    <span>${product.currentBidPrice}</span>
                    <span>Bids: {product.bidsCount}</span>
                </div>
            </div>

            <button onClick={() => {
                onHandleDelte(product.id)
                notify()
            }} className="text-xs font-bold transition-colors hover:bg-gray-100 w-6 h-6 rounded-full flex items-center justify-center"><i className="fa-solid fa-x"></i></button>
        </li>
    );
}
