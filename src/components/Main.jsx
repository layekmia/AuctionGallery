import { useState } from "react";
import Product from "./product";
import { useEffect } from "react";
import FavItems from "./FavProduct";

export default function Main() {
  const [products, setProduct] = useState([]);
  const [favItems, setFavItems] = useState([]);
  const [addItems, setAddItems] = useState([]);

  function handleAddItem(item) {
    setFavItems((items) => [item, ...items]);
    setAddItems((items) => [...items, item.id]);
  }

  function handleDeleteItem(itemId) {
    setFavItems((items) => items.filter((item) => item.id !== itemId));
    setAddItems((items) => items.filter((item) => item !== itemId));
  }

  useEffect(function () {
    async function getProduct() {
      try {
        const res = await fetch(`./product.json`);
        if (!res.ok) throw new Error("api fetch to failed");
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error(err.message);
      }
    }

    getProduct();
  }, []);

  return (
    <main className="bg-[#EBF0F5] lg:pt-[110px] lg:pb-[100px] py-[60px]">
      <div className="max-w-6xl mx-auto lg:px-0 px-4">
        <h2 className="text-[28px] text-[#0E2954] mb-3 font-semibold">Active Auctions</h2>
        <p className="text-lg text-black opacity-80">
          Discover and bid on extraordinary items
        </p>

        <div className="grid lg:grid-cols-[1fr_auto] grid-cols-1 lg:items-start  gap-6 mt-7  ">
          <div className="bg-white rounded-xl">
            <ul>
              <li className="flex items-center justify-between lg:p-5 px-4 py-5 border-b border-[#DCE5F3] text-sm">
                <p>Item</p>
                <div className="flex items-center lg:gap-12 gap-4">
                  <p>Current bid</p>
                  <p>Time left</p>
                  <p>Bid now</p>
                </div>
              </li>
              {products.map((item) => (
                <Product
                  item={item}
                  key={item.id}
                  onHandleFavItems={handleAddItem}
                  isDisabled={addItems.includes(item.id)}
                />
              ))}
            </ul>
          </div>

          <FavItems favItems={favItems} onHandleDelte={handleDeleteItem} />
        </div>
      </div>
    </main>
  );
}
