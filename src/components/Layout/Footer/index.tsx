import Link from "next/link";
import Image from "next/image";
import Logo from "../Header/Logo";
import { Icon } from "@iconify/react/dist/iconify.js";
import { headerData } from "../Header/Navigation/menuData";

const footer = () => {
  return (
    <footer className="py-10" style={{backgroundColor:"#1c2e5b", color:'white'}}>
      <div className="container mx-auto lg:max-w-screen-xl md:max-w-screen-md px-4">
        <div className="grid grid-cols-1 gap-y-10 gap-x-16 sm:grid-cols-2 lg:grid-cols-12 xl:gap-x-8">
          <div className='col-span-4 md:col-span-12 lg:col-span-4'>
            <Logo />
            <div className='flex items-center gap-4'>
              <Link href="https://www.aparat.com/pishro_energy_bahar" className='hover:text-primary text-black text-3xl'>
                <Icon icon="simple-icons:aparat" className="text-white/70" />
              </Link>
              <Link href="https://www.youtube.com/@pishro-energy-bahar/videos" className='hover:text-primary text-black text-3xl'>
                <Icon icon="tabler:brand-youtube" className="text-white/70" />
              </Link>
              <Link href="https://wa.me/https://api.whatsapp.com/send/?phone=%2B989127271732&text&type=phone_number&app_absent=0" className='hover:text-primary text-black text-3xl'>
                <Icon icon="tabler:brand-whatsapp" className="text-white/70"/>
              </Link>
              <Link href="https://www.instagram.com/accounts/login/?next=https%3A%2F%2Fwww.instagram.com%2Fpishro_energy_bahar%2F&is_from_rle" className='hover:text-primary text-black text-3xl'>
                <Icon
                  icon="tabler:brand-instagram"
                  className="text-white/70"
                />
              </Link>
            </div>
          </div>
          <div className="col-span-2">
            <h3 className="mb-4 text-2xl font-medium text-white/70">دسترسی آسان</h3>
            <ul>
              {headerData.map((item, index) => (
                <li key={index} className="mb-2  hover:text-primary w-fit text-white/70">
                  <Link href={item.href} >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="col-span-2">
          
          </div>
          <div className='col-span-4 md:col-span-4 lg:col-span-4'>
            <div className="flex gap-2 mt-10" >
              <Icon
                icon="tabler:phone"
                className="text-primary text-3xl inline-block me-2"
              />
              <h5 className="text-lg text-white/70"> 02133992305</h5>
            </div>
            <div className="flex gap-2 mt-10">
              <Icon
                icon="tabler:phone"
                className="text-primary text-3xl inline-block me-2"
              />
              <h5 className="text-lg text-white/70"> 09121821056</h5>
            </div>
            <div className="flex gap-2 mt-10">
              <Icon
                icon="tabler:folder"
                className="text-primary text-3xl inline-block me-2"
              />
              <h5 className="text-lg text-white/70">pishro.energy.bahar1398@gmail.com</h5>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default footer;
