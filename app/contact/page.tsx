import { Button } from "@/components/ui/button";
import image6 from "@/public/images/B20190923T000000374_1200x600.jpg";
import Image from "next/image";
const page = () => {
  return (
    <div className="container mx-auto bg-[#141414] ">
         <div className=" px-4 mx-auto sm:max-w-xl md:max-w-7xl lg:px-12 bg-[#141414]  lg:max-w-full xl:mr-0 2xl:col-span-2 ">
            <h3 className="font-[800]
text-[48px] md:text-[128px] text-[#D8D8D8]">CONTACT US</h3>
            </div>
            <div className="pb-32 md:px-16 flex flex-col md:flex-row gap-x-12">
                <form className="w-full md:w-[50%]">
                <div className="flex flex-col md:flex-rwo px-4   md:px-0 justify-between   md:gap-y-0 md:gap-x-8">
                    <div>

                <label htmlFor="full-name" className="  text-md font-[400] text-[#9F9F9F]">First name</label>
      <input
        type="text"
        id="full-name"
        name="First name"
        placeholder="First name"
        className="mt-1 w-full bg-[#222222] placeholder:text-[#454545] text-[#454545] rounded-[4px] p-2 "
        required
      />
      </div>
      <div className="mt-8 md:mt-4">
       <label htmlFor="Last name" className="  text-md font-[400]  text-[#9F9F9F]">Last name</label>
      <input
        type="text"
        id="Last name"
        name="Last name"
        placeholder="Last name"
        className="mt-1 w-full bg-[#222222] placeholder:text-[#454545] text-[#454545] rounded-[4px] p-2 "
        required
      />
      </div>
                </div>


                <div className="flex flex-col px-4 md:px-0 md:flex-rwo gap-y-4 md:gap-y-0 justify-between gap-x-8 mt-8 md:mt-4">
                    <div>

                <label htmlFor="full-name" className="  text-md font-[400] text-[#9F9F9F]">First name</label>
      <input
        type="text"
        id="full-name"
        name="First name"
        placeholder="First name"
        className="mt-1 w-full bg-[#222222] placeholder:text-[#454545] text-[#454545] rounded-[4px] p-2 "
        required
      />
      </div>
      <div className="mt-8 md:mt-4">
       <label htmlFor="Last name" className="  text-md font-[400] text-[#9F9F9F]">Last name</label>
      <input
        type="text"
        id="Last name"
        name="Last name"
        placeholder="Last name"
        className="mt-1 w-full bg-[#222222] placeholder:text-[#454545] text-[#454545] rounded-[4px] p-2 "
        required
      />
      </div>
                </div>

                <div className="flex justify-between  md:gap-y-0 px-4 md:px-0 gap-x-8 ">
                    <div className="mt-8 md:mt-4 w-full">

                    <label htmlFor="role" className="text-md font-[400] text-[#9F9F9F]">
    Role
</label>
<select
  id="role"
  name="role"
  defaultValue="Role"
  className="mt-1 w-full bg-[#222222] outline-none text-[#454545] rounded-[4px] p-2"
  required
>
  <option value="Role" disabled>
    Role
  </option>
  <option value="Admin">Role</option>
  <option value="User">User</option>
</select>

      </div>

                </div>

                <div className="mt-8 md:mt-4 gap-y-8 md:gap-y-0 px-4 md:px-0">
       <label htmlFor="Description" className="  text-md font-[400] text-[#9F9F9F]">Description</label>
      <textarea
        id="Description"
        name="Description"
        rows="4"
        placeholder="Description"
        className="mt-1 w-full bg-[#222222] h-[163px]  placeholder:text-[#454545] text-[#454545] rounded-[4px] p-2 "
        required
      />
      </div>
      <div className="px-4 md:px-0 py-8">
<Button className="text-[24px] text-[#FFFFFF] bg-[#7D61F2] cursor-pointer hover:bg-[#7D61F2]/50 rounded-[4px] py-4 px-24">
  Send
</Button>
</div>

                </form>
                <div className="px-4 md:px-0">
                <div

      className='relative h-[544px] shadow-2xl md:w-[563px] rounded-[10px] overflow-hidden  ' >


<Image
  src={image6}
  fill
  priority
  className='w-full   rounded-[10px]  object-cover'
/>
</div>
                </div>
            </div>
         </div>
  )
}

export default page