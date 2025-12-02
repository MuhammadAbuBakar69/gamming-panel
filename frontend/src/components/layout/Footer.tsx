import { Link } from 'react-router-dom'
import { FaTelegram, FaTwitter, FaInstagram, FaDiscord } from 'react-icons/fa'

const footerLinks = {
  slotGames: [
    { label: 'Slots', path: '/casino/slots' },
    { label: 'Skill Games', path: '/casino/skill-games' },
    { label: 'Jackpot', path: '/casino/jackpot' },
    { label: 'Bonus Buy', path: '/casino/bonus-buy' },
    { label: 'Crash Games', path: '/casino/crash' },
  ],
  liveCasino: [
    { label: 'Roulette', path: '/live-casino/roulette' },
    { label: 'Blackjack', path: '/live-casino/blackjack' },
    { label: 'Live Casino', path: '/live-casino' },
    { label: 'Table Games', path: '/live-casino/table-games' },
    { label: 'Video Poker', path: '/live-casino/video-poker' },
  ],
  casino: [
    { label: 'About Us', path: '/about' },
    { label: 'Promotions', path: '/promotions' },
    { label: 'Tournaments', path: '/tournaments' },
    { label: 'Affiliate Program', path: '/affiliate' },
    { label: 'Loyalty Program', path: '/vip' },
    { label: 'Refer a friend', path: '/refer' },
    { label: 'Blog', path: '/blog' },
  ],
  legal: [
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'Bonus Terms', path: '/bonus-terms' },
    { label: 'Responsible Gambling', path: '/responsible-gambling' },
  ],
  support: [
    { label: 'Live Support', path: '/support' },
    { label: 'FAQ', path: '/faq' },
    { label: 'Contact', path: '/contact' },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-[#0D1117] border-t border-[#1C2333] mt-auto">
      <div className="px-4 py-8">
        {/* Main Content */}
        <div className="flex gap-12">
          {/* Logo and Social */}
          <div className="w-48">
            <Link to="/" className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 bg-[#0EA5E9] rounded flex items-center justify-center">
                <span className="text-white font-bold text-xs">C</span>
              </div>
              <span className="text-sm font-bold text-white">
                CRYP<span className="text-[#0EA5E9]">TINO</span>
              </span>
            </Link>
            <p className="text-[10px] text-[#7D8CA3] mb-3">© 2025 Cryptino. All rights reserved.</p>
            
            {/* Social Links */}
            <div className="flex items-center gap-3">
              <a href="#" className="text-[#7D8CA3] hover:text-white transition-colors">
                <FaTelegram className="w-4 h-4" />
              </a>
              <a href="#" className="text-[#7D8CA3] hover:text-white transition-colors">
                <FaTwitter className="w-4 h-4" />
              </a>
              <a href="#" className="text-[#7D8CA3] hover:text-white transition-colors">
                <FaInstagram className="w-4 h-4" />
              </a>
              <a href="#" className="text-[#7D8CA3] hover:text-white transition-colors">
                <FaDiscord className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Links Grid */}
          <div className="flex-1 grid grid-cols-5 gap-6">
            <div>
              <h4 className="font-medium text-white text-xs mb-3">SLOT GAMES</h4>
              <ul className="space-y-1.5">
                {footerLinks.slotGames.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-[11px] text-[#7D8CA3] hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white text-xs mb-3">LIVE CASINO</h4>
              <ul className="space-y-1.5">
                {footerLinks.liveCasino.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-[11px] text-[#7D8CA3] hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white text-xs mb-3">CASINO</h4>
              <ul className="space-y-1.5">
                {footerLinks.casino.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-[11px] text-[#7D8CA3] hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white text-xs mb-3">LEGAL</h4>
              <ul className="space-y-1.5">
                {footerLinks.legal.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-[11px] text-[#7D8CA3] hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-white text-xs mb-3">SUPPORT</h4>
              <ul className="space-y-1.5">
                {footerLinks.support.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-[11px] text-[#7D8CA3] hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Licenses and Badges */}
        <div className="border-t border-[#1C2333] mt-6 pt-6">
          <p className="text-[10px] text-[#7D8CA3] mb-4 max-w-3xl leading-relaxed">
            Cryptino is owned and operated by Natural Nine B.V., Curaçao company registration number 160998, with its
            registered address at Korporaalweg 10, Willemstad, Curaçao and is licensed by the Curaçao Gaming Control Board.
          </p>
          
          {/* License Badges */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold border border-[#7D8CA3] rounded-full w-7 h-7 flex items-center justify-center text-[#7D8CA3]">18+</span>
            </div>
            <div className="text-[#7D8CA3] text-[9px]">
              <div className="font-medium">RESPONSIBLE</div>
              <div>GAMBLING</div>
            </div>
            <div className="text-[#7D8CA3] text-[9px]">
              <div className="font-medium">GAMBLERS</div>
              <div>ANONYMOUS</div>
            </div>
            <div className="bg-[#1C2333] px-2 py-1 rounded text-[9px] font-bold text-[#7D8CA3]">
              GCB
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
