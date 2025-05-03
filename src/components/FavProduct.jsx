import { EmptyFav } from "./InitialFavList";
import { FavoriteItems } from "./FavItem";

export default function FavItems({favItems, onHandleDelte }) {
  
    const totalBid = favItems.map(item => item.currentBidPrice).reduce((acc, curr) => acc + curr, 0);


  return (
    <div className="bg-white lg:w-[350px] rounded-xl lg:px-4">
      <p className="text-2xl font-medium flex items-center gap-3 justify-center border-b border-[#DCE5F3] pb-3 pt-6">
        <i className="fa-regular fa-heart"></i>
        <span className="text-[#0E2954]">Favorite Items</span>
      </p>

      <ul>
        {favItems.length !== 0 ? favItems.map((product) => (
          <FavoriteItems key={product.id} product={product} onHandleDelte={onHandleDelte} />
        )): <EmptyFav/>}
      </ul>

      <div className="border-t border-[#DCE5F3] p-6 flex items-center justify-between text-xl">
        <h4>Total bids Amount</h4>

        <span>${totalBid}</span>
      </div>
    </div>
  );
}


