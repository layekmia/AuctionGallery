import React from 'react'
import NavMenu from './NavMenu'

export default function MobileMenu() {
  return (
    <div className="lg:hidden absolute px-5 bg-[#2c3e50] w-full py-5 z-50">
        <div className="flex items-center justify-end gap-4">
          <span className="w-10 h-10 flex items-center justify-center bg-[#EBF0F5] rounded-full">
            <i className="fa-solid fa-bell text-xl"></i>
          </span>
          <div className="avatar">
            <div className="w-10 rounded-full">
              <img src="https://plus.unsplash.com/premium_photo-1689568126014-06fea9d5d341?fm=jpg&q=60&w=3000&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cHJvZmlsZXxlbnwwfHwwfHx8MA%3D%3D" />
            </div>
          </div>
        </div>
        <ul className="font-poppins flex flex-col lg:flex items-center gap-5 text-white text-lg text-5 text-right">
          <li>
            <a href="#">Home</a>
          </li>
          <li>
            <a href="#">Auctino</a>
          </li>
          <li>
            <a href="#">Categories</a>
          </li>
          <li>
            <a href="#">How to works</a>
          </li>
        </ul>
    </div>
  )
}
