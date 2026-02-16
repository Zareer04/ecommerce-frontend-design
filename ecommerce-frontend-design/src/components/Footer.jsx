export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 border-t mt-10">
      <div className="max-w-[1200px] mx-auto px-4 py-10 grid grid-cols-1 md:grid-cols-6 gap-10">

        {/* Brand */}
        <div>
          <h2 className="font-semibold text-xl flex items-center gap-2 mb-2">
            <div className="bg-blue-500 p-2 rounded-lg"></div> Brand
          </h2>

          <p className="text-gray-600 text-sm mb-4">
            Best information about the company goes here but now lorem ipsum is
          </p>

          <div className="flex gap-3 text-gray-500">
            <i className="fab fa-facebook"></i>
            <i className="fab fa-twitter"></i>
            <i className="fab fa-linkedin"></i>
            <i className="fab fa-instagram"></i>
          </div>
        </div>

        {/* About */}
        <div>
          <h3 className="font-semibold mb-3">About</h3>
          <ul className="text-gray-600 flex flex-col gap-2 text-sm">
            <li>About Us</li>
            <li>Find store</li>
            <li>Categories</li>
            <li>Blogs</li>
          </ul>
        </div>

        {/* Partnership */}
        <div>
          <h3 className="font-semibold mb-3">Partnership</h3>
          <ul className="text-gray-600 flex flex-col gap-2 text-sm">
            <li>About Us</li>
            <li>Find store</li>
            <li>Categories</li>
            <li>Blogs</li>
          </ul>
        </div>

        {/* Information */}
        <div>
          <h3 className="font-semibold mb-3">Information</h3>
          <ul className="text-gray-600 flex flex-col gap-2 text-sm">
            <li>Help Center</li>
            <li>Money Refund</li>
            <li>Shipping</li>
            <li>Contact us</li>
          </ul>
        </div>

        {/* For users */}
        <div>
          <h3 className="font-semibold mb-3">For users</h3>
          <ul className="text-gray-600 flex flex-col gap-2 text-sm">
            <li>Login</li>
            <li>Register</li>
            <li>Settings</li>
            <li>My Orders</li>
          </ul>
        </div>

        {/* Get app */}
        <div>
          <h3 className="font-semibold mb-3">Get App</h3>
          <img src="/appstore.png" className="w-32 mb-2" />
          <img src="/playstore.png" className="w-32" />
        </div>
      </div>

      <div className="w-full bg-gray-200 py-4 text-center text-gray-600 text-sm">
        © 2023 Ecommerce.
      </div>
    </footer>
  );
}
