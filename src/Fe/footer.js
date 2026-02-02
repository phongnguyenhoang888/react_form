export default function Footer(){
    return(
         <footer class="bg-gray-900 text-gray-300 pt-10 pb-6">
      <div class="container mx-auto px-6 max-w-6xl">
        <div class="flex flex-col md:flex-row md:justify-between md:space-x-12">
          {/* <!-- Thông tin liên hệ --> */}
          <div class="mb-8 md:mb-0 md:w-1/3">
            <h3 class="text-white text-xl font-semibold mb-4">
              Liên hệ SBAY Việt Nam
            </h3>
            <p>
              🏢 Địa chỉ: Thôn Nghĩa Tây, Xã Đại Nghĩa, Huyện Đại Lộc, Tỉnh
              Quảng Nam
            </p>
            <p>
              📞 Hotline:
              <a href="tel:0815340488" class="text-indigo-400 hover:underline"
                >0399265172</a
              >
            </p>
            <p>
              ✉️ Email:
              <a
                href="mailto:support@sbay.vn"
                class="text-indigo-400 hover:underline"
                >phoongnguyenhoang@gmail.com</a
              >
            </p>
            <p class="mt-4 text-sm text-gray-500">
              Giờ làm việc: 8:00 - 23:00 (T2 - T7)
            </p>
          </div>

          {/* <!-- Liên kết nhanh --> */}
          <div class="mb-8 md:mb-0 md:w-1/3">
            <h3 class="text-white text-xl font-semibold mb-4">
              Liên kết nhanh
            </h3>
            <ul class="space-y-2">
              <li>
                <a href="#" class="hover:text-indigo-400">Chính sách đổi trả</a>
              </li>
              <li>
                <a href="#" class="hover:text-indigo-400">Hướng dẫn mua hàng</a>
              </li>
              <li>
                <a href="#" class="hover:text-indigo-400"
                  >Câu hỏi thường gặp (FAQ)</a
                >
              </li>
              <li>
                <a href="#" class="hover:text-indigo-400">Điều khoản sử dụng</a>
              </li>
              <li>
                <a href="#" class="hover:text-indigo-400">Chính sách bảo mật</a>
              </li>
            </ul>
          </div>

          {/* <!-- Mạng xã hội --> */}
          <div class="md:w-1/3">
            <h3 class="text-white text-xl font-semibold mb-4">
              Kết nối với chúng tôi
            </h3>
            <div class="flex space-x-4">
              <a
                href="https://facebook.com/sbay"
                target="_blank"
                class="hover:text-indigo-400"
                aria-label="Facebook"
              >
                <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path
                    d="M22 12a10 10 0 1 0-11.5 9.8v-6.9h-2.6v-2.9h2.6v-2.2c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.3.2 2.3.2v2.5h-1.2c-1.2 0-1.6.7-1.6 1.4v1.9h2.8l-.4 2.9h-2.4v6.9A10 10 0 0 0 22 12"
                  />
                </svg>
              </a>
              <a
                href="https://zalo.me/sbay"
                target="_blank"
                class="hover:text-indigo-400"
                aria-label="Zalo"
              >
                <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path
                    d="M12 2C6.5 2 2 6.4 2 12c0 3.5 1.9 6.6 4.7 8.3-.1-.5-.3-1.3-.1-1.8.2-.6 1.3-4 1.3-4s-.3-.7-.3-1.7c0-1.6.9-2.8 2-2.8.9 0 1.3.7 1.3 1.5 0 .9-.6 2.2-.9 3.4-.2 1 .5 1.8 1.6 1.8 2 0 3.5-2.1 3.5-5 0-2.6-1.9-4.4-4.7-4.4-3.2 0-5.2 2.4-5.2 4.9 0 1 .4 1.9 1 2.5.1.1.1.3.1.4 0 .1-.1.4-.2.5-.1.1-.5.1-.8 0-2.8-1.3-4.2-5-4.2-8.1C4.7 6 8.2 2 12 2z"
                  />
                </svg>
              </a>
              <a
                href="https://youtube.com/sbay"
                target="_blank"
                class="hover:text-indigo-400"
                aria-label="YouTube"
              >
                <svg class="w-6 h-6 fill-current" viewBox="0 0 24 24">
                  <path
                    d="M23.5 6.2a2.8 2.8 0 0 0-2-2c-1.7-.5-8.5-.5-8.5-.5s-6.8 0-8.5.5a2.8 2.8 0 0 0-2 2A29.7 29.7 0 0 0 2 12a29.7 29.7 0 0 0 .5 5.8 2.8 2.8 0 0 0 2 2c1.7.5 8.5.5 8.5.5s6.8 0 8.5-.5a2.8 2.8 0 0 0 2-2A29.7 29.7 0 0 0 24 12a29.7 29.7 0 0 0-.5-5.8zM10 16.5v-9l6 4.5-6 4.5z"
                  />
                </svg>
              </a>
              {/* <!-- Thêm icon mạng xã hội khác nếu cần --> */}
            </div>
            <p class="mt-4 text-sm text-gray-500">
              Theo dõi SBAY để cập nhật ưu đãi & tin tức mới nhất.
            </p>
          </div>
        </div>

        <hr class="my-6 border-gray-700" />

        <div class="text-center text-gray-500 text-sm">
          © 2025 ACC Game Việt Nam. Bảo lưu mọi quyền.
        </div>
      </div>
    </footer>
    )
}