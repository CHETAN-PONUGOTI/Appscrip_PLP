// components/Banner.jsx
import { FiGrid } from 'react-icons/fi';
const Banner = () => (
  <div className="bg-black text-[#EB4C4C] py-2 flex justify-center items-center gap-8 text-[10px] uppercase tracking-widest">
    <div className="flex items-center gap-2"><FiGrid /> Lorem ipsum dolor</div>
    <div className="hidden md:flex items-center gap-2"><FiGrid /> Lorem ipsum dolor</div>
    <div className="hidden md:flex items-center gap-2"><FiGrid /> Lorem ipsum dolor</div>
  </div>
);

export default Banner;