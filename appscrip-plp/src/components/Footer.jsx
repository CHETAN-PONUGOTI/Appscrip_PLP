// components/Footer.jsx
import { AiFillInstagram, AiFillLinkedin } from 'react-icons/ai';

const Footer = () => (
  <footer className="bg-black text-white py-16 px-4 md:px-20">
    <div className="flex flex-col md:flex-row justify-between gap-12 border-b border-gray-800 pb-12">
      <div className="md:w-1/2">
        <h4 className="uppercase font-bold mb-4">Be the first to know</h4>
        <p className="text-sm text-gray-400 mb-6">Sign up for updates from mettā muse.</p>
        <div className="flex gap-4">
          <input type="email" placeholder="Enter your e-mail..." className="bg-white text-black p-3 flex-1 md:max-w-xs" />
          <button className="border border-gray-500 px-8 py-3 uppercase text-sm text-gray-400">Subscribe</button>
        </div>
      </div>
      <div className="md:w-1/3">
        <h4 className="uppercase font-bold mb-4">Contact Us</h4>
        <p className="text-sm text-gray-400">+44 221 133 5360</p>
        <p className="text-sm text-gray-400 mb-6">customercare@mettamuse.com</p>
        <h4 className="uppercase font-bold mb-2">Currency</h4>
        <p className="font-bold flex items-center gap-2">🇺🇸 USD</p>
      </div>
    </div>
    
    <div className="flex flex-col md:flex-row justify-between mt-12 gap-8 text-sm">
      <div className="flex flex-col gap-2">
        <h4 className="font-bold text-lg mb-2">mettā muse</h4>
        <a href="#" className="text-gray-300">About Us</a>
        <a href="#" className="text-gray-300">Stories</a>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="font-bold text-lg mb-2">Quick Links</h4>
        <a href="#" className="text-gray-300">Orders & Shipping</a>
        <a href="#" className="text-gray-300">Join/Login as a Seller</a>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-4">Follow Us</h4>
        <div className="flex gap-4 text-2xl mb-8">
          <AiFillInstagram />
          <AiFillLinkedin />
        </div>
        <h4 className="font-bold uppercase mb-4">mettā muse Accepts</h4>
        <div className="flex gap-2 flex-wrap grayscale opacity-70">
          <div className="w-10 h-6 bg-gray-600 rounded"></div>
          <div className="w-10 h-6 bg-gray-600 rounded"></div>
          <div className="w-10 h-6 bg-gray-600 rounded"></div>
        </div>
      </div>
    </div>
  </footer>
);

export default Footer;