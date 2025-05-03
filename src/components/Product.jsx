import { toast } from "react-toastify";

export default function Product({ item, onHandleFavItems, isDisabled }) {

  const notify = () => toast("Item added to your favourite list");

  function handleItem() {
    notify();
    onHandleFavItems(item);
  }

  return (
    <li className="flex items-center justify-between lg:gap-0 gap-2 py-5 lg:px-8 px-4 border-b border-[#DCE5F3]">
      <div className="flex items-start lg:gap-5 gap-2">
        <img
          className="w-14 h-14 lg:w-20 lg:h-20 object-cover rounded-md"
          src={item.image}
          alt={item.title}
        />
        <p className="text-sm lg:text-base">{item.title}</p>
      </div>

      <div className="flex items-center lg:gap-12 gap-3">
        <p className="text-sm lg:text-base">${item.currentBidPrice}</p>
        <p className="text-sm lg:text-base">{item.timeLeft}</p>

        <button disabled={isDisabled} onClick={handleItem} className={`addBtn ${isDisabled ? 'cursor-not-allowed': ''}`}>
          {isDisabled ? (
            <i className="fa-solid fa-heart  text-red-600"></i>
          ) : (
            <i className="fa-regular fa-heart"></i>
          )}
        </button>
      </div>
    </li>
  );
}
