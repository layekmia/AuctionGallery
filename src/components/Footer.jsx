import Logo from './Logo'
import NavMenu from './NavMenu'

export default function Footer() {
  return (
    <footer className="flex flex-col items-center justify-center py-[100px] gap-5">
       <Logo/>
        <div className="flex items-center gap-2.5">
            <span>Bid.</span>
            <span>Win.</span>
            <span>Won.</span>
        </div>
        <NavMenu/>
        <p>©2025AuctionHub. All rights reserved.</p>
    </footer>
  )
}
