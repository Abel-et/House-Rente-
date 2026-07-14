export default function HeroSection(){
    return (
            <div className="hidden lg:flex lg:w-1/2 relative">
      <img
        src="/images/hero.jpg"
        alt="hero"
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div className="absolute inset-0 bg-blue-700/50" />

      <div className="relative z-10 flex flex-col justify-between p-12 text-white">
        <h1 className="text-5xl font-black">
          RentFlow
        </h1>

        <div>
          <h2 className="text-5xl font-bold mb-4">
            Welcome Home.
          </h2>

          <p className="text-lg max-w-md">
            Join your property community to manage payments,
            submit maintenance requests, and stay connected.
          </p>
        </div>
      </div>
    </div>
    )
}