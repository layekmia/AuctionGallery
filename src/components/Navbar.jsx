import Logo from "./Logo";
import NavMenu from "./NavMenu";

export default function NavBar({handleToggle}) {
  return (
      <nav className="bg-white h-[60px] px-5 lg:px-12 flex justify-between items-center">
       <Logo/>
       <NavMenu/>
        <div className="flex items-center gap-4">
          <span className=" hidden w-10 h-10 lg:flex items-center justify-center bg-[#EBF0F5] rounded-full">
            <i className="fa-solid fa-bell text-xl"></i>
          </span>
          <div className="avatar hidden lg:block">
            <div className="w-10 rounded-full">
              <img src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D" />
            </div>
          </div>

          <button onClick={handleToggle}><i className="lg:hidden fa-solid fa-bars text-2xl"></i></button>
        </div>
      </nav>
  );
}
