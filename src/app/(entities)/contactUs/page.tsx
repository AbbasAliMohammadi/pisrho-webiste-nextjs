import { getAddresses } from '@/lib/data';
import ContactForm from '@/components/Home/contactUs/contactForm';
import MapComponent from '@/components/Home/contactUs/MyMapComponent';
import "@/style/css/map.css"
import { Metadata } from 'next';
export const metadata: Metadata = {
  title: "ارتباط با شرکت پیشرو انرژی بهار",
};
export default async function ContactPage() {
  const addresses = await getAddresses();
  return (
    <main className="p-8 max-w-6xl mx-auto">
      <section id="contactUs" aria-labelledby="contactUs">
      <h1 className="text-3xl font-bold mb-6">ارتباط با ما</h1> 
      <div className={`grid gap-6 animate-fadeIn ${addresses.length === 1 ? 'md:grid-cols-1' : 'md:grid-cols-2'}`}>
        {addresses.map((add:any, index:any) => (
          <div key={index} className="border rounded mapDiv">
            <h3 className="font-semibold text-lg">{add.branch.name}</h3>
            <p>{add.phone} | {add.email}</p>
            <p>{add.address}</p>
            <MapComponent position={[add.latitude, add.longitude]} />
          </div>
        ))}
      </div>

      <div className='mt-9 p-8 item-align-center'>
        <h1 className="text-3xl font-semibold mb-6 text-center">ارسال پیام</h1>
        <ContactForm />
      </div>
    </section>
    </main>
  )
}
