
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Mail, Star, Facebook, Instagram, Twitter } from 'lucide-react';

const AppStoreIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="150" height="50" viewBox="0 0 150 50" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="150" height="50" rx="7.2" fill="black"/>
        <g clipPath="url(#clip0_105_2)">
            <path d="M30.4079 18.25C27.0579 18.25 24.5579 20.925 24.5579 24.6625C24.5579 28.4125 27.1579 31.225 30.7079 31.15C30.9079 33.85 33.1579 35.125 34.6079 35.125C36.0079 35.125 36.6879 34.375 38.1879 34.375C39.7179 34.375 40.3079 35.1625 41.7079 35.125C43.0579 35.0875 44.6379 34.075 45.3879 32.6875C41.6579 31.4125 40.3079 27.55 40.3079 27.55C44.2379 25.7875 45.6879 21.925 45.6879 21.925C44.3379 19.6375 41.8579 18.25 41.8579 18.25C40.6579 17.875 39.3879 18.25 39.3879 18.25C36.2379 18.2125 35.7079 20.275 35.7079 20.275C35.7079 20.275 35.1079 18.2875 33.4079 18.25H30.4079Z" fill="#F0F0F0"/>
            <path d="M37.5079 16.75C38.2579 15.8125 38.9379 14.3875 38.6379 13C37.5879 13.075 36.3079 13.75 35.4079 14.65C34.8079 15.2125 34.1879 16.075 34.5079 17.1625C35.5579 17.425 36.7579 17.125 37.5079 16.75Z" fill="#F0F0F0"/>
        </g>
        <text x="55" y="23" fill="white" fontSize="12" fontFamily="Arial, sans-serif">Download on the</text>
        <text x="55" y="38" fill="white" fontSize="18" fontFamily="Arial, sans-serif" fontWeight="bold">App Store</text>
        <defs>
          <clipPath id="clip0_105_2">
            <rect width="24" height="24" fill="white" transform="translate(24 13)"/>
          </clipPath>
        </defs>
    </svg>
);

const GooglePlayIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg width="150" height="50" viewBox="0 0 150 50" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="150" height="50" rx="7.2" fill="black"/>
        <g>
            <path d="M30.824 16.66L32.144 17.47L42.254 11.5L36.884 8.79L30.824 16.66Z" fill="#00A04D"/>
            <path d="M30.824 33.7L36.884 42.07L42.254 38.86L32.144 32.89L30.824 33.7Z" fill="#0073D9"/>
            <path d="M19.274 25.18L30.824 16.66V33.7L19.274 25.18Z" fill="#FFC900"/>
            <path d="M43.814 25.18L32.144 17.47V32.89L43.814 25.18Z" fill="#E84335"/>
        </g>
        <text x="55" y="23" fill="white" fontSize="12" fontFamily="Arial, sans-serif">GET IT ON</text>
        <text x="55" y="38" fill="white" fontSize="18" fontFamily="Arial, sans-serif" fontWeight="bold">Google Play</text>
    </svg>
);


const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 288 330" fill="currentColor" {...props}>
        <path d="M207.2 22.1c-21.6 0-41.4 12.3-50.5 31.4V1.8c0-0.9-0.8-1.7-1.7-1.7s-1.7 0.8-1.7 1.7v156.9c-0.2 6.5-1.9 12.9-4.9 18.7 -3.1 5.8-7.4 10.8-12.7 14.7 -5.3 3.9-11.4 6.6-17.9 8.1 -6.5 1.5-13.2 1.8-19.8 0.9 -6.6-0.9-13-2.9-18.8-6 -5.9-3.1-11.1-7.2-15.4-12.2 -4.3-5-7.6-10.8-9.8-17.1 -2.2-6.3-3.2-12.9-3.1-19.5 0.1-6.6 1.4-13.1 3.9-19.1 2.5-6 6.1-11.5 10.6-16.1 4.5-4.7 9.8-8.4 15.6-11.2 5.8-2.8 12.1-4.6 18.4-5.3 1-0.1 1.9 0.6 2 1.6 0.1 1-0.6 1.9-1.6 2 -5.7 0.6-11.2 2.2-16.3 4.7 -5.1 2.5-9.6 5.8-13.4 9.9 -3.8 4.1-6.7 8.9-8.6 14.1 -1.9 5.2-2.8 10.8-2.7 16.3 0.1 5.5 1.1 11.1 3 16.3 2 5.2 4.9 9.9 8.6 13.9 3.7 4 8.1 7.2 12.9 9.5 4.8 2.3 10.1 3.6 15.4 3.9 5.3 0.3 10.6-0.3 15.8-1.8 5.1-1.5 10-3.9 14.2-7.1 4.2-3.2 7.8-7.3 10.4-11.8 2.7-4.5 4.5-9.6 5.2-14.8 0.2-1.3 0.3-2.6 0.3-3.9V66.2c0-0.9-0.8-1.7-1.7-1.7s-1.7 0.8-1.7 1.7v73.2c-7.5-1.1-14.8-3.1-21.5-6.1 -6.8-3-12.8-7-17.9-11.8 -5.1-4.8-9.2-10.5-12.1-16.6 -2.9-6.1-4.5-12.7-4.7-19.4 -0.2-6.7 0.9-13.4 3.4-19.6 2.5-6.2 6.2-11.8 10.9-16.6 4.7-4.8 10.4-8.6 16.6-11.3 6.2-2.7 12.9-4.2 19.6-4.4 6.7-0.2 13.4 0.9 19.6 3.4 6.2 2.5 11.8 6.2 16.6 10.9 4.8 4.7 8.6 10.4 11.3 16.6 2.7 6.2 4.2 12.9 4.4 19.6 0.2 6.7-0.9 13.4-3.4 19.6 -2.5 6.2-6.2 11.8-10.9 16.6 -4.7 4.8-10.4 8.6-16.6 11.3 -6.2 2.7-12.9 4.2-19.6 4.4 -0.9 0-1.7 0.8-1.7 1.7s0.8 1.7 1.7 1.7c6.9-0.2 13.8-1.7 20.3-4.5 6.5-2.8 12.5-6.9 17.6-12 5.1-5.1 9.2-11.1 12-17.6 2.8-6.5 4.5-13.4 4.7-20.3 0.2-7-0.9-13.9-3.2-20.5 -2.3-6.6-5.8-12.7-10.2-18.1s-9.8-9.9-15.9-13.4c-6.1-3.5-12.8-5.9-19.7-7.1 -6.9-1.2-14-1.3-21-0.2 -7 1.1-13.8 3.4-20 6.9 -6.2 3.5-11.7 8-16.1 13.4 -4.5 5.4-7.8 11.6-9.9 18.2 -2.1 6.6-2.9 13.6-2.4 20.5 0.5 6.9 2.2 13.7 5.1 19.8 2.9 6.1 6.9 11.6 11.7 16.1 4.9 4.5 10.5 8.1 16.6 10.6 6.1 2.5 12.6 4 19.1 4.1h0.8c0.9 0 1.7-0.8 1.7-1.7s-0.8-1.7-1.7-1.7c-6.1-0.2-12.1-1.5-17.9-3.9 -5.7-2.4-11-5.8-15.4-10.1 -4.5-4.3-8-9.4-10.4-15.1 -2.4-5.7-3.6-11.8-3.6-17.9 0-6.1 1.2-12.2 3.6-17.9 2.4-5.7 6-10.8 10.4-15.1 4.5-4.3 9.7-7.7 15.4-10.1 5.7-2.4 11.8-3.6 17.9-3.6s12.2 1.2 17.9 3.6c5.7 2.4 10.8 6 15.1 10.4 4.3 4.5 7.7 9.7 10.1 15.4 2.4 5.7 3.6 11.8 3.6 17.9 0 6.1-1.2 12.2-3.6 17.9 -2.4 5.7-6 10.8-10.4 15.1 -4.3 4.5-9.7 7.7-15.4 10.1 -5.7 2.4-11.8 3.6-17.9 3.6s-12.2-1.2-17.9-3.6c-5.7-2.4-10.8-6-15.1-10.4 -4.3-4.5-7.7-9.7-10.1-15.4 -2.4-5.7-3.6-11.8-3.6-17.9 0-1 0.8-1.7 1.7-1.7s1.7 0.8 1.7 1.7c0 5.5 1.1 11.1 3.1 16.3 2.1 5.2 5.1 9.9 9 13.9 3.9 4 8.7 7.2 13.9 9.5 5.2 2.3 10.8 3.6 16.3 3.9 5.5 0.3 11.1-0.3 16.3-1.8 5.2-1.5 10.1-3.9 14.2-7.1 4.2-3.2 7.8-7.3 10.4-11.8 2.7-4.5 4.5-9.6 5.2-14.8 0.7-5.3 0.6-10.6-0.3-15.8 -0.9-5.3-2.9-10.3-5.8-15.1 -2.9-4.8-6.8-9-11.3-12.5 -4.5-3.5-9.6-6.2-15-8.1 -5.4-1.9-11.2-2.8-16.9-2.8z"/>
        <path d="M154.8 158.9c0.9 0 1.7-0.8 1.7-1.7V1.7c0-0.9-0.8-1.7-1.7-1.7s-1.7 0.8-1.7 1.7v155.5c0 0.9 0.7 1.7 1.7 1.7z"/>
    </svg>
);


export function Footer() {
  return (
    <footer className="w-full text-white">
      <div className="bg-[#313133] py-8">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex items-center space-x-2">
                <div className="text-3xl font-extrabold tracking-tight flex items-center">
                    SpeedyGrocer
                    <Star className="w-6 h-6 ml-1 text-orange-400 fill-current"/>
                </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-bold text-orange-400">NEW TO SPEEDYGROCER?</h3>
              <p className="text-sm mt-1">Subscribe to our newsletter to get updates on our latest offers!</p>
              <form className="flex flex-col sm:flex-row gap-4 mt-4">
                <div className="relative flex-grow">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <Input 
                    type="email" 
                    placeholder="Enter E-mail Address" 
                    className="bg-white text-gray-800 border-gray-400 pl-10 w-full"
                  />
                </div>
                <Button type="submit" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-black">
                  Subscribe
                </Button>
              </form>
              <div className="flex items-center space-x-2 mt-4">
                <Checkbox id="terms" className="border-white data-[state=checked]:bg-white data-[state=checked]:text-black"/>
                <Label htmlFor="terms" className="text-xs text-gray-300">
                  I agree to SpeedyGrocer's Privacy and Cookie Policy. You can unsubscribe from newsletters at any time. 
                  <Link href="#" className="underline text-orange-400 ml-1">I accept the Legal Terms</Link>
                </Label>
              </div>
            </div>

            <div className="md:col-start-3 md:row-start-1">
                <div className="flex items-start gap-4">
                    <div className="bg-orange-400 p-2 rounded-md">
                        <Star className="h-8 w-8 text-white fill-current"/>
                    </div>
                    <div>
                        <h3 className="font-bold">DOWNLOAD SPEEDYGROCER FREE APP</h3>
                        <p className="text-sm">Get access to exclusive offers!</p>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                    <Link href="#" aria-label="Download on the App Store">
                        <AppStoreIcon className="h-12 w-auto"/>
                    </Link>
                    <Link href="#" aria-label="Get it on Google Play">
                        <GooglePlayIcon className="h-12 w-auto"/>
                    </Link>
                </div>
            </div>

          </div>
        </div>
      </div>
      <div className="bg-[#535357] py-8">
        <div className="container mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            <div>
                <h4 className="font-bold mb-4">NEED HELP?</h4>
                <ul className="space-y-2">
                    <li><Link href="#" className="hover:underline">Chat with us</Link></li>
                    <li><Link href="#" className="hover:underline">Help Center</Link></li>
                    <li><Link href="#" className="hover:underline">Contact us</Link></li>
                    <li><Link href="#" className="hover:underline">Delivery timelines and fees</Link></li>
                    <li><Link href="#" className="hover:underline">How to return a product</Link></li>
                    <li><Link href="#" className="hover:underline">Report a Product</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-4">ABOUT SPEEDYGROCER</h4>
                <ul className="space-y-2">
                    <li><Link href="#" className="hover:underline">About us</Link></li>
                    <li><Link href="#" className="hover:underline">Careers</Link></li>
                    <li><Link href="#" className="hover:underline">Terms and Conditions</Link></li>
                    <li><Link href="#" className="hover:underline">Privacy Notice</Link></li>
                    <li><Link href="#" className="hover:underline">Cookie Notice</Link></li>
                    <li><Link href="#" className="hover:underline">Flash Sales</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-4">MAKE MONEY WITH US</h4>
                <ul className="space-y-2">
                    <li><Link href="#" className="hover:underline">Sell on SpeedyGrocer</Link></li>
                    <li><Link href="#" className="hover:underline">Become a Sales Consultant</Link></li>
                    <li><Link href="#" className="hover:underline">Become a Logistics Service Partner</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-4">INTERNATIONAL</h4>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
                    <li><Link href="#" className="hover:underline">Algerie</Link></li>
                    <li><Link href="#" className="hover:underline">Maroc</Link></li>
                    <li><Link href="#" className="hover:underline">Côte d'Ivoire</Link></li>
                    <li><Link href="#" className="hover:underline">Nigeria</Link></li>
                    <li><Link href="#" className="hover:underline">Egypt</Link></li>
                    <li><Link href="#" className="hover:underline">Senegal</Link></li>
                    <li><Link href="#" className="hover:underline">Kenya</Link></li>
                    <li><Link href="#" className="hover:underline">Uganda</Link></li>
                </ul>
            </div>
        </div>
      </div>
      <div className="bg-[#2a2a2c] py-8 text-gray-400">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h4 className="font-bold mb-4 text-white">JOIN US ON</h4>
                <div className="flex space-x-4">
                    <Link href="#" className="hover:text-white"><Facebook /></Link>
                    <Link href="#" className="hover:text-white"><Instagram /></Link>
                    <Link href="#" className="hover:text-white"><Twitter /></Link>
                    <Link href="#" className="hover:text-white"><TikTokIcon className="h-6 w-6" /></Link>
                </div>
            </div>
            <div>
              <h4 className="font-bold mb-4 text-white">PAYMENT METHODS</h4>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <p>VISA</p>
                <p>MasterCard</p>
                <p>MTN</p>
                <p>Telecel Cash</p>
              </div>
            </div>
          </div>
          <hr className="border-t border-gray-700 my-8" />
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-4 text-xs">
            <div>
              <h5 className="font-bold mb-2 text-white">Apple</h5>
              <ul className="space-y-1">
                <li><Link href="#" className="hover:underline">Banana</Link></li>
                <li><Link href="#" className="hover:underline">Binatone</Link></li>
                <li><Link href="#" className="hover:underline">Bruhm</Link></li>
                <li><Link href="#" className="hover:underline">DELL</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-2 text-white">Delron</h5>
              <ul className="space-y-1">
                <li><Link href="#" className="hover:underline">Fragrance World</Link></li>
                <li><Link href="#" className="hover:underline">Hikers</Link></li>
                <li><Link href="#" className="hover:underline">Hp</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-2 text-white">Huawei</h5>
              <ul className="space-y-1">
                <li><Link href="#" className="hover:underline">Infinix</Link></li>
                <li><Link href="#" className="hover:underline">Ingco</Link></li>
                <li><Link href="#" className="hover:underline">Itel</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-2 text-white">JBL</h5>
              <ul className="space-y-1">
                <li><Link href="#" className="hover:underline">Lenovo</Link></li>
                <li><Link href="#" className="hover:underline">LG</Link></li>
                <li><Link href="#" className="hover:underline">Lindy</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-2 text-white">Mitsui</h5>
              <ul className="space-y-1">
                <li><Link href="#" className="hover:underline">MTN</Link></li>
                <li><Link href="#" className="hover:underline">Nasco</Link></li>
                <li><Link href="#" className="hover:underline">NIVEA</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-2 text-white">Nokia</h5>
              <ul className="space-y-1">
                <li><Link href="#" className="hover:underline">Oraimo</Link></li>
                <li><Link href="#" className="hover:underline">Roch</Link></li>
                <li><Link href="#" className="hover:underline">Samsung</Link></li>
              </ul>
            </div>
             <div>
              <h5 className="font-bold mb-2 text-white">SILVER CREST</h5>
              <ul className="space-y-1">
                <li><Link href="#" className="hover:underline">Sony</Link></li>
                <li><Link href="#" className="hover:underline">TECNO</Link></li>
                <li><Link href="#" className="hover:underline">Toshiba</Link></li>
              </ul>
            </div>
             <div>
              <h5 className="font-bold mb-2 text-white">Vizio</h5>
              <ul className="space-y-1">
                <li><Link href="#" className="hover:underline">Westpoint</Link></li>
                <li><Link href="#" className="hover:underline">Westpool</Link></li>
                <li><Link href="#" className="hover:underline">White Label</Link></li>
              </ul>
            </div>
          </div>
          <hr className="border-t border-gray-700 my-8" />
           <div className="text-center text-xs">
              <p>&copy; {new Date().getFullYear()} SpeedyGrocer. All rights reserved.</p>
           </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

    