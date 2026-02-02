export default function Home(){
    return(
         <main class="container mx-auto px-6 py-8 flex max-w-6xl min-h-[500px]">
      {/* <!-- Menu trái: chiếm khoảng 1/4 chiều rộng --> */}
      <aside class="w-64 bg-white rounded-lg shadow p-4 border border-gray-200">
        <h2 class="text-xl font-semibold mb-6 text-gray-800">Danh mục Game</h2>
        <nav class="flex flex-col space-y-3">
          <a
            href="lol.html"
            class="flex items-center gap-3 p-3 rounded-md hover:bg-indigo-50 hover:shadow-md transition"
          >
            <img
              src="https://img.icons8.com/color/48/000000/league-of-legends.png"
              alt="Liên Minh Huyền Thoại"
              class="w-8 h-8"
            />
            <span class="text-gray-700 font-medium">Liên Minh Huyền Thoại</span>
            <span
              class="ml-auto bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold"
              >Hot</span
            >
          </a>

          <a
            href="pubg.html"
            class="flex items-center gap-3 p-3 rounded-md hover:bg-indigo-50 hover:shadow-md transition"
          >
            <img
              src="https://img.icons8.com/color/48/000000/pubg.png"
              alt="PUBG"
              class="w-8 h-8"
            />
            <span class="text-gray-700 font-medium">PUBG</span>
          </a>

          <a
            href="freefire.html"
            class="flex items-center gap-3 p-3 rounded-md hover:bg-indigo-50 hover:shadow-md transition"
          >
            <img
              src="https://img.icons8.com/color/48/000000/free-fire.png"
              alt="Free Fire"
              class="w-8 h-8"
            />
            <span class="text-gray-700 font-medium">Free Fire</span>
            <span
              class="ml-auto bg-green-500 text-white text-xs px-2 py-0.5 rounded-full font-semibold"
              >Mới</span
            >
          </a>

          <a
            href="lienquan.html"
            class="flex items-center gap-3 p-3 rounded-md hover:bg-indigo-50 hover:shadow-md transition"
          >
            <img src="/Fe/image/lienquan.jpg" alt="Liên Quân" class="w-8 h-8" />
            <span class="text-gray-700 font-medium">Liên Quân</span>
          </a>

          {/* <!-- Thêm game khác tương tự --> */}
        </nav>
      </aside>

      {/* <!-- Nội dung chính bên phải: chiếm 3/4 chiều rộng --> */}
      <section class="w-3/4 pl-6">
        <h1 class="text-3xl font-bold mb-6 text-gray-800">
          Danh sách tài khoản game
        </h1>

        {/* <!-- 2 -->

        <!-- Thêm các card tương tự ở đây -->

        <!-- 2 -->

        <!-- Thêm các card tương tự ở đây --> */}

        <div class="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {/* <!-- Các thẻ tài khoản game --> */}
          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src="/Fe/image/s2-1.jpg"
              alt="Tài khoản LMHT"
              class="w-full h-44 object-cover"
            />
            <div class="p-4">
              <h2 class="font-semibold text-lg text-indigo-700 mb-1">
                Acc LMHT - Rank Challenger
              </h2>
              <p class="text-gray-600 mb-2">Level 200 - 150+ Skin</p>
              <p class="text-red-600 font-bold text-xl mb-4">1.200.000₫</p>

              <div class="flex space-x-3">
                <button
                  class="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition-colors"
                >
                  Mua ngay
                </button>
                <button
                  class="flex-1 border border-indigo-600 text-indigo-600 py-2 rounded hover:bg-indigo-50 transition-colors"
                >
                  <a href="detail.html"> Xem chi tiết</a>
                </button>
              </div>
            </div>
          </div>

          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src="/Fe/image/s2-1.jpg"
              alt="Tài khoản LMHT"
              class="w-full h-44 object-cover"
            />
            <div class="p-4">
              <h2 class="font-semibold text-lg text-indigo-700 mb-1">
                Acc LMHT - Rank Challenger
              </h2>
              <p class="text-gray-600 mb-2">Level 200 - 150+ Skin</p>
              <p class="text-red-600 font-bold text-xl mb-4">1.200.000₫</p>

              <div class="flex space-x-3">
                <button
                  class="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition-colors"
                >
                  Mua ngay
                </button>
                <button
                  class="flex-1 border border-indigo-600 text-indigo-600 py-2 rounded hover:bg-indigo-50 transition-colors"
                >
                  <a href="detail.html"> Xem chi tiết</a>
                </button>
              </div>
            </div>
          </div>
          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src="/Fe/image/s2-1.jpg"
              alt="Tài khoản LMHT"
              class="w-full h-44 object-cover"
            />
            <div class="p-4">
              <h2 class="font-semibold text-lg text-indigo-700 mb-1">
                Acc LMHT - Rank Challenger
              </h2>
              <p class="text-gray-600 mb-2">Level 200 - 150+ Skin</p>
              <p class="text-red-600 font-bold text-xl mb-4">1.200.000₫</p>

              <div class="flex space-x-3">
                <button
                  class="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition-colors"
                >
                  Mua ngay
                </button>
                <button
                  class="flex-1 border border-indigo-600 text-indigo-600 py-2 rounded hover:bg-indigo-50 transition-colors"
                >
                  <a href="detail.html"> Xem chi tiết</a>
                </button>
              </div>
            </div>
          </div>
          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src="/Fe/image/s2-1.jpg"
              alt="Tài khoản LMHT"
              class="w-full h-44 object-cover"
            />
            <div class="p-4">
              <h2 class="font-semibold text-lg text-indigo-700 mb-1">
                Acc LMHT - Rank Challenger
              </h2>
              <p class="text-gray-600 mb-2">Level 200 - 150+ Skin</p>
              <p class="text-red-600 font-bold text-xl mb-4">1.200.000₫</p>

              <div class="flex space-x-3">
                <button
                  class="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition-colors"
                >
                  Mua ngay
                </button>
                <button
                  class="flex-1 border border-indigo-600 text-indigo-600 py-2 rounded hover:bg-indigo-50 transition-colors"
                >
                  <a href="detail.html"> Xem chi tiết</a>
                </button>
              </div>
            </div>
          </div>
          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src="/Fe/image/s2-1.jpg"
              alt="Tài khoản LMHT"
              class="w-full h-44 object-cover"
            />
            <div class="p-4">
              <h2 class="font-semibold text-lg text-indigo-700 mb-1">
                Acc LMHT - Rank Challenger
              </h2>
              <p class="text-gray-600 mb-2">Level 200 - 150+ Skin</p>
              <p class="text-red-600 font-bold text-xl mb-4">1.200.000₫</p>

              <div class="flex space-x-3">
                <button
                  class="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition-colors"
                >
                  Mua ngay
                </button>
                <button
                  class="flex-1 border border-indigo-600 text-indigo-600 py-2 rounded hover:bg-indigo-50 transition-colors"
                >
                  <a href="detail.html"> Xem chi tiết</a>
                </button>
              </div>
            </div>
          </div>
          <div
            class="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src="/Fe/image/s2-1.jpg"
              alt="Tài khoản LMHT"
              class="w-full h-44 object-cover"
            />
            <div class="p-4">
              <h2 class="font-semibold text-lg text-indigo-700 mb-1">
                Acc LMHT - Rank Challenger
              </h2>
              <p class="text-gray-600 mb-2">Level 200 - 150+ Skin</p>
              <p class="text-red-600 font-bold text-xl mb-4">1.200.000₫</p>

              <div class="flex space-x-3">
                <button
                  class="flex-1 bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700 transition-colors"
                >
                  Mua ngay
                </button>
                <button
                  class="flex-1 border border-indigo-600 text-indigo-600 py-2 rounded hover:bg-indigo-50 transition-colors"
                >
                  <a href="detail.html"> Xem chi tiết</a>
                </button>
              </div>
            </div>
          </div>

          {/* <!-- 2 -->

          <!-- Thêm các card tương tự ở đây --> */}
        </div>
      </section>

      {/* <!--  --> */}
    </main>
    )
}