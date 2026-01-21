import heroImg from "../assets/homepage/image.png";

export default function Hero() {
  return (
    <section className="bg-[#F0F2F5]">
      <div className="max-w-7xl mx-auto px-4 py-10 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">

          {/* LEFT CONTENT */}
          <div className="
            max-w-lg
            mx-auto text-center
            lg:mx-0 lg:ml-32 lg:text-left
          ">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight text-gray-900">
              Learn with expert <br /> anytime anywhere
            </h1>

            <p className="mt-4 text-gray-500 max-w-md mx-auto lg:mx-0">
              Our mission is to help people to find the best course online
              and learn with expert anytime, anywhere.
            </p>

            <button className="mt-6 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 text-sm font-medium">
              Create Account
            </button>
          </div>

          {/* RIGHT IMAGE */}
          <div className="relative">
            <img
              src={heroImg}
              alt="Hero"
              className="
                w-full object-contain
                mt-6 lg:-mt-7 mx-4
              " 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
