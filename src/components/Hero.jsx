export default function Hero() {
  return (
    <div className="relative h-[calc(100vh-60px)]">
      <div className="absolute inset-0 bg-[url('https://t4.ftcdn.net/jpg/07/71/74/31/360_F_771743170_ImU66eSW1ZUlbBGmvdRc95tpLLTACtZU.jpg')] bg-no-repeat bg-cover bg-center blur-sm lg:blur-0"></div>
      <div className="relative z-10 h-full w-full backdrop-blur-sm bg-black/30">
        <div className="max-w-6xl mx-auto text-white pt-[160px] flex flex-col gap-5 items-center lg:items-start px-5 lg:px-0">
          <h1 className="text-center lg:text-left text-2xl lg:text-4xl font-sora font-semibold lg:leading-[50px]">
            Bid on Unique Items from <br /> Around the World
          </h1>
          <p className="text-xl opacity-8 text-center lg:text-left">
            Discover rare collectibles, luxury goods, and vintage <br />{" "}
            treasures in our curated auctions
          </p>
          <button className="mt-2.5 px-8 py-3 rounded-3xl bg-[#2c3e50] lg:bg-white text-white text-lg font-500 font-sora lg:text-black">
            Explore Auctions
          </button>
        </div>
      </div>
    </div>
  );
}
