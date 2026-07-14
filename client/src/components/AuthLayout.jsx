import HeroSection from './HeroSection'

export default function AuthLayout({children}){
    return(
        <div className="flex min-h-screen">
      <HeroSection />

      <div className="w-full lg:w-1/2 flex items-center justify-center bg-white p-8">
        <div className="w-full max-w-md">
          {children}
        </div>
      </div>
    </div>
    )
}