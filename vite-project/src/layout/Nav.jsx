import { FiSidebar } from "react-icons/fi";
import { PiControlBold } from "react-icons/pi";
import { TbManFilled } from "react-icons/tb";
import { CgProfile } from "react-icons/cg";

const Nav = () => {
  return (
    <div className='flex items-center justify-between text-white bg-black p-4'>
      <div className="flex items-center gap-5">
        <div className="text-2xl">
      <FiSidebar />
        </div>
      <h1 className='text-amber-50'>*******</h1>
      <div className="rotate-90 text-[20px]">
      <PiControlBold />
      </div>
      </div>
      <div className="flex items-center gap-5">
        <div>
        <h1>Sharopov Nabinur</h1>
        <div className="flex gap-[3px] items-center">
         <TbManFilled />
           <p>Manager</p>
        </div>
        </div>
        <CgProfile className="size-9" />
      </div>
    </div>
  )
}

export default Nav  



