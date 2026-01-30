import Link  from 'next/link'
import Image from "next/image"
import image3 from "@/public/images/Group 4 (1).png"
const Logo = () => {
  return (
      <Link href='/'>
      <div className='relative h-[39.28px] w-[40.15px]' >
  {/* Overlay */}
  {/* <div className='absolute inset-0 custom-gradient  z-10 '></div> */}

  {/* Image */}
  <Image
    src={image3}
    alt="Logo"
    fill
    priority
    className=' object-cover w-full h-full'
  />
</div>
      </Link>
  )
}

export default Logo
