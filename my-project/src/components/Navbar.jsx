import { ShoppingCart } from "lucide-react";

const Navbar = ({ cartCount }) => {
  return (
    <nav className="bg-white shadow-sm px-6 py-3 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <a className="text-xl font-extrabold text-gray-900 tracking-tight">
          Digi<span className="text-primary">Tools</span>
        </a>

        {/* Nav Links */}
        <ul className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
          <li><a href="#" className="hover:text-primary transition">Features</a></li>
          <li><a href="#" className="hover:text-primary transition">Pricing</a></li>
          <li><a href="#" className="hover:text-primary transition">Pricing</a></li>
          <li><a href="#" className="hover:text-primary transition">Resources</a></li>
          <li><a href="#" className="hover:text-primary transition">FAQ</a></li>
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <div className="relative">
            <button className="btn btn-ghost btn-sm btn-circle">
              <ShoppingCart size={20} />
            </button>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-primary text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </div>
          <a href="#" className="text-sm font-medium text-gray-600 hover:text-primary hidden sm:block">Login</a>
          <button className="btn btn-primary btn-sm text-white px-5 rounded-full">Sign Up</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;