
import { Link } from "react-router-dom";
export default function Header(){


    return(
        <>
         <header id="index-9999" class="bg-white shadow">
      <div
        class="container mx-auto flex items-center justify-between py-4 px-6"
      >
        {/* <!-- Logo bên trái cố định --> */}
        <div
          class="text-2xl font-bold text-indigo-600 cursor-pointer flex-shrink-0"
        >
          SBAY GameAcc
        </div>

        {/* <!-- Phần giữa căn giữa toàn header --> */}
        <div
          class="flex-1 flex justify-center items-center space-x-8 max-w-4xl"
        >
          {/* <!-- Menu nằm bên trái trong phần giữa --> */}
          <nav class="bg-white shadow-md">
            <div class="max-w-7xl mx-auto px-4">
              <ul class="flex space-x-8 py-4">
                <li class="relative group">
                  <Link to="/" class="text-blue-700 font-semibold"
                    >HOME</Link>
                  {/* <!-- Submenu cấp 2 --> */}
                </li>

                <li class="relative group">
                  <a href="#" class="text-blue-700 font-semibold">Game</a>
                  {/* <!-- Submenu cấp 2 --> */}
                  <ul
                    class="absolute left-0 mt-2 w-40 bg-white rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity"
                  >
                    <li>
                      <a href="#" class="block px-4 py-2 hover:bg-blue-100"
                        >Liên Quân</a
                      >
                    </li>
                    <li>
                      <a href="#" class="block px-4 py-2 hover:bg-blue-100"
                        >Liên Minh Huyền Thoại</a
                      >
                    </li>
                    <li>
                      <a href="#" class="block px-4 py-2 hover:bg-blue-100"
                        >PUBG</a
                      >
                    </li>
                    <li>
                      <a href="#" class="block px-4 py-2 hover:bg-blue-100"
                        >Free Fire</a
                      >
                    </li>
                  </ul>
                </li>

                <li class="relative group">
                  <a href="#" class="text-blue-700 font-semibold"
                    >Loại tài khoản</a
                  >
                  <ul
                    class="absolute left-0 mt-2 w-40 bg-white border rounded shadow-lg opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity duration-200"
                  >
                    <li>
                      <a href="#" class="block px-4 py-2 hover:bg-blue-100"
                        >Rank Cao</a
                      >
                    </li>
                    <li>
                      <a href="#" class="block px-4 py-2 hover:bg-blue-100"
                        >Skin VIP</a
                      >
                    </li>
                    <li>
                      <a href="#" class="block px-4 py-2 hover:bg-blue-100"
                        >Mới tạo</a
                      >
                    </li>
                  </ul>
                </li>

                <li>
                  <a href="#" class="text-blue-700 font-semibold">Khuyến mãi</a>
                </li>
                <li>
                  <a href="hotro.html" class="text-blue-700 font-semibold"
                    >Support</a
                  >
                </li>
              </ul>
            </div>
          </nav>

          {/* <!-- Thanh tìm kiếm nằm bên phải trong phần giữa --> */}
          <div class="flex-shrink-0 w-72">
            <input
              type="text"
              placeholder="Tìm tài khoản game..."
              class="w-full rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* <!-- Nút đăng nhập + giỏ hàng bên phải --> */}
        <div class="flex items-center space-x-4 flex-shrink-0">
          <Link to="/login" class="text-indigo-600 font-semibold hover:underline">
            Đăng nhập
          </Link>
          <button
            class="bg-indigo-600 text-white px-5 py-2 rounded shadow hover:bg-indigo-700 transition flex items-center gap-2"
          >
            <i class="fas fa-shopping-cart"></i> Giỏ hàng
          </button>
        </div>
      </div>
        </header>
        </>
    );
}