import plumber from '../src/assets/b.jpg'
import carp from '../src/assets/d.jpg'
import sal from '../src/assets/c.jpg'
import e from '../src/assets/e.png'
import f from '../src/assets/f.png'
import g from '../src/assets/g.png'
import h from '../src/assets/h.png'
import tool from './assets/a.jpg'

function Home() {
  return (
    <>
      <nav className="bg-slate-100 shadow-md fixed w-full top-0 left-0 border-b-2 border-slate-400">
        <div className="max-w-7.5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Left Side: Logo + Nav */}
            <div className="flex items-center space-x-10">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-sky-600">ServiceFlex</h1>
              </div>

              {/* Navigation */}
              <div className="hidden md:flex space-x-6">
                <a href="#" className="text-gray-700 transition hover:scale-110 hover:text-sky-600 font-medium">Home</a>
                <a href="#" className="text-gray-700 transition hover:scale-110 hover:text-sky-600 font-medium">About</a>
                <a href="#" className="text-gray-700 transition hover:scale-110 hover:text-sky-600 font-medium">Services</a>
                <a href="#" className="text-gray-700 transition hover:scale-110 hover:text-sky-600 font-medium">Contact</a>
              </div>
            </div>

            {/* Right Side: Search + Buttons */}
            <div className="flex items-center gap-6">
              {/* Search */}
              <div className="flex max-w-xs w-full bg-gray-100 px-4 py-2.5 border border-gray-200 focus-within:border-slate-950 focus-within:bg-transparent transition-all rounded-md">
                <input
                  type="text"
                  placeholder="Search something..."
                  className="w-full text-sm bg-transparent outline-none pr-2"
                />
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 192.904 192.904" width="16px"
                  className="cursor-pointer fill-gray-400">
                  <path d="m190.707 180.101-47.078-47.077c11.702-14.072 18.752-32.142 18.752-51.831C162.381 36.423 125.959 0 81.191 0 36.422 0 0 36.423 0 81.193c0 44.767 36.422 81.187 81.191 81.187 19.688 0 37.759-7.049 51.831-18.751l47.079 47.078a7.474 7.474 0 0 0 5.303 2.197 7.498 7.498 0 0 0 5.303-12.803zM15 81.193C15 44.694 44.693 15 81.191 15c36.497 0 66.189 29.694 66.189 66.193 0 36.496-29.692 66.187-66.189 66.187C44.693 147.38 15 117.689 15 81.193z">
                  </path>
                </svg>
              </div>

              {/* Buttons */}
              <div className="hidden md:flex space-x-2">
                <a href="#" className="px-6 py-2.5 cursor-pointer rounded-3xl text-blue-700 transition hover:scale-110 text-sm font-semibold tracking-wider bg-white border border-blue-300 shadow-[inset_0_0_8px_rgba(96,165,250,0.3)] hover:shadow-[0_0_10px_rgba(96,165,250,0.4)] transition-all">
                  Login
                </a>
                <a href="#" className="inline-block rounded-3xl bg-blue-800 px-6 py-2 text-sm font-medium text-white transition hover:scale-110 hover:shadow-xl">
                  Signup
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button id="menu-btn" className="text-gray-700 focus:outline-none">☰</button>
            </div>
          </div>
        </div>
      </nav>

      <div className='flex justify-center pt-20 mt-10 '>
        {/* Left Div */}
        <div className='flex flex-col bg-slate-100 w-1/3 h-150 p-4 border-3 border-slate-400 rounded-3xl mr-19'>
          <div className=' text-2xl text-center mt-14'>
            <h1 className='flex justify-center'>What Kind Of work u r searching for </h1>
          </div>
          <div className="flex space-x-15 mt-12 justify-center">
            <div className=" items-center transition hover:scale-108 justify-center rounded-md ">
              <img src={e} className='w-20 rounded-xl' />
              <a href="#" className="flex justify-center text-gray-700 transition hover:scale-110 hover:text-sky-600 font-medium">Plumber</a>
            </div>
            <div className=" items-center transition hover:scale-109 justify-center ">
              <img src={f} className='w-20 rounded-xl'/>
              <a href="#" className="flex justify-center  text-gray-700 transition hover:scale-110 hover:text-sky-600 font-medium">Carpenter</a>
            </div>
            <div className=" items-center transition hover:scale-108 justify-center rounded-md ">
              <img src={g} className='w-20 rounded-xl' />
              <a href="#" className="flex justify-center text-gray-700 transition hover:scale-110 hover:text-sky-600 font-medium">Salon</a>
            </div>
            
          </div>
          <div className='flex items-center'>
          <div className=" mt-8 ml-13 items-center transition hover:scale-108 justify-center rounded-md ">
              <img src={h} className='w-20 rounded-xl' />
              <a href="#" className="flex justify-center text-gray-700 transition hover:scale-110 hover:text-sky-600 font-medium">Electrician</a>
            </div>
            </div>
        </div>

        {/* Right Div */}
        <div className='flex flex-col  bg-slate-100 w-200 h-150 p-2  border-3 border-slate-400 rounded-3xl ml-4'>
          

          <div className='flex mb-10'>
             <div className='w-1/2 p-1'>
              <img src={plumber} alt="Plumber" className="w-100 rounded-xl shadow-lg pt-1 transition hover:scale-105 " />
          </div>

            <div className='w-1/2 p-4'>

             <img src={sal} alt="sal" className="w-100 rounded-xl shadow-lg  pt- transition hover:scale-110 " />

          </div>

        </div>
          
           <div className='flex mb-10'>
             <div className='w-1/2 p-1'>
               <img src={carp} alt="carp" className="w-125 rounded-xl shadow-lg  pt-8 transition hover:scale-105" />
          </div>

            <div className='w-1/2 p-4'>

             <img src={tool} alt="tool" className="w-100 rounded-xl shadow-lg  pt-1transition hover:scale-108 " />

          </div>

        </div>
  
        </div>
      </div>


      











        






     
    </>
  )
}

export default Home