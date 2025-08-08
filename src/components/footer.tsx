
'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { Mail, Star } from 'lucide-react';

const AppStoreIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 300 101" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="300" height="100.8" rx="14.4" fill="black"/>
        <path d="M211.433 50.4C211.433 42.422 217.933 35.888 227.18 35.888C236.427 35.888 242.927 42.422 242.927 50.4C242.927 58.378 236.427 64.912 227.18 64.912C217.933 64.912 211.433 58.378 211.433 50.4ZM227.18 25.132C212.593 25.132 200.67 36.43 200.67 50.4C200.67 64.37 212.593 75.668 227.18 75.668C241.767 75.668 253.69 64.37 253.69 50.4C253.69 36.43 241.767 25.132 227.18 25.132ZM138.32 28.932C140.71 26.248 144.15 25.132 148.24 25.132C157.08 25.132 163.92 31.732 163.92 41.812V64.652H153.24V43.172C153.24 37.812 149.76 35.252 145.44 35.252C141.6 35.252 138.84 37.212 138.84 41.332V64.652H128.16V28.932H138.32ZM170.835 64.652V28.932H180.995V38.132H181.355C183.155 32.532 187.955 28.212 193.355 28.212C194.435 28.212 195.395 28.332 196.235 28.572V39.092C195.275 38.732 194.315 38.612 193.355 38.612C188.795 38.612 185.355 42.092 185.355 46.532V64.652H170.835ZM121.282 50.4C121.282 42.422 114.782 35.888 105.535 35.888C96.288 35.888 89.788 42.422 89.788 50.4C89.788 58.378 96.288 64.912 105.535 64.912C114.782 64.912 121.282 58.378 121.282 50.4ZM105.535 25.132C90.948 25.132 79.025 36.43 79.025 50.4C79.025 64.37 90.948 75.668 105.535 75.668C120.122 75.668 132.045 64.37 132.045 50.4C132.045 36.43 120.122 25.132 105.535 25.132Z" fill="white"/>
        <path d="M48.068 36.5C41.618 36.5 36.818 41.75 36.818 49.325C36.818 56.825 41.818 62.45 48.668 62.3C49.068 67.7 53.618 70.25 56.518 70.25C59.318 70.25 60.668 68.75 63.668 68.75C66.718 68.75 67.918 70.325 70.718 70.25C73.418 70.175 76.568 68.15 78.068 65.375C70.618 62.825 67.918 55.1 67.918 55.1C75.768 51.575 78.668 43.85 78.668 43.85C75.968 39.275 71.018 36.5 71.018 36.5C68.618 35.75 66.068 36.5 66.068 36.5C59.768 36.425 58.718 40.55 58.718 40.55C58.718 40.55 57.518 36.575 54.118 36.5H48.068Z" fill="#F0F0F0"/>
        <path d="M62.318 33.5C63.818 31.625 65.168 28.775 64.568 26C62.468 26.15 59.918 27.5 58.118 29.3C56.918 30.425 55.668 32.15 56.318 34.325C58.418 34.85 60.818 34.25 62.318 33.5Z" fill="#F0F0F0"/>
    </svg>
);

const GooglePlayIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg viewBox="0 0 300 101" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
        <rect width="300" height="100.8" rx="14.4" fill="black"/>
        <path d="M211.398 50.4C211.398 42.422 217.898 35.888 227.145 35.888C236.392 35.888 242.892 42.422 242.892 50.4C242.892 58.378 236.392 64.912 227.145 64.912C217.898 64.912 211.398 58.378 211.398 50.4ZM227.145 25.132C212.558 25.132 200.635 36.43 200.635 50.4C200.635 64.37 212.558 75.668 227.145 75.668C241.732 75.668 253.655 64.37 253.655 50.4C253.655 36.43 241.732 25.132 227.145 25.132ZM136.635 64.652V28.932H146.795V38.132H147.155C148.955 32.532 153.755 28.212 159.155 28.212C160.235 28.212 161.195 28.332 162.035 28.572V39.092C161.075 38.732 160.115 38.612 159.155 38.612C154.595 38.612 151.155 42.092 151.155 46.532V64.652H136.635ZM103.882 48.018L112.522 52.338L103.882 56.658V48.018ZM131.242 49.338L115.162 40.578C114.202 40.098 113.122 40.458 112.522 41.338V41.458L121.282 45.778L103.882 37.698C103.042 37.338 102.082 37.338 101.242 37.698L83.8425 45.778L92.6025 50.098L81.2025 56.218C80.4825 56.698 80.4825 57.658 81.2025 58.138L92.6025 64.258L83.8425 68.578C82.9925 69.058 82.0425 68.818 81.2025 68.098L101.242 56.658C102.082 56.178 103.042 56.178 103.882 56.658L121.282 66.898L112.522 62.578V62.458C113.122 63.338 114.202 63.698 115.162 63.178L131.242 54.418C132.322 53.818 132.682 52.498 132.082 51.418C131.842 50.458 131.242 49.338 131.242 49.338Z" fill="white"/>
        <path d="M48.898 33.32L51.538 34.94L71.758 23L61.018 16.58L48.898 33.32Z" fill="#00A04D"/>
        <path d="M48.898 67.4L61.018 84.14L71.758 77.72L51.538 65.78L48.898 67.4Z" fill="#0073D9"/>
        <path d="M25.798 50.36L48.898 33.32L48.898 67.4L25.798 50.36Z" fill="#FFC900"/>
        <path d="M74.878 50.36L51.538 34.94V65.78L74.878 50.36Z" fill="#E84335"/>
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
                    JUMIA
                    <Star className="w-6 h-6 ml-1 text-orange-400 fill-current"/>
                </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-bold text-orange-400">NEW TO JUMIA?</h3>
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
                  I agree to Jumia's Privacy and Cookie Policy. You can unsubscribe from newsletters at any time. 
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
                        <h3 className="font-bold">DOWNLOAD JUMIA FREE APP</h3>
                        <p className="text-sm">Get access to exclusive offers!</p>
                    </div>
                </div>
                <div className="flex gap-4 mt-4">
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
                </ul>
                <h4 className="font-bold my-4">USEFUL LINKS</h4>
                <ul className="space-y-2">
                    <li><Link href="#" className="hover:underline">Service Centers</Link></li>
                    <li><Link href="#" className="hover:underline">How to buy on Jumia</Link></li>
                    <li><Link href="#" className="hover:underline">Delivery timelines and fees</Link></li>
                    <li><Link href="#" className="hover:underline">How to return a product on Jumia</Link></li>
                    <li><Link href="#" className="hover:underline">Corporate and Bulk Purchases</Link></li>
                    <li><Link href="#" className="hover:underline">Report a Product</Link></li>
                    <li><Link href="#" className="hover:underline">Dispute Resolution Policy</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-4">ABOUT JUMIA GHANA</h4>
                <ul className="space-y-2">
                    <li><Link href="#" className="hover:underline">About us</Link></li>
                    <li><Link href="#" className="hover:underline">Jumia careers</Link></li>
                    <li><Link href="#" className="hover:underline">Terms and Conditions</Link></li>
                    <li><Link href="#" className="hover:underline">Jumia Payment Information Guidelines</Link></li>
                    <li><Link href="#" className="hover:underline">Black Friday</Link></li>
                    <li><Link href="#" className="hover:underline">Jumia Store Credit Terms & Conditions</Link></li>
                    <li><Link href="#" className="hover:underline">Privacy Notice</Link></li>
                    <li><Link href="#" className="hover:underline">Cookie Notice</Link></li>
                    <li><Link href="#" className="hover:underline">Ship your products with Jumia</Link></li>
                    <li><Link href="#" className="hover:underline">Flash Sales</Link></li>
                    <li><Link href="#" className="hover:underline">Official Stores</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-4">MAKE MONEY WITH JUMIA</h4>
                <ul className="space-y-2">
                    <li><Link href="#" className="hover:underline">Sell on Jumia</Link></li>
                    <li><Link href="#" className="hover:underline">Vendor Hub</Link></li>
                    <li><Link href="#" className="hover:underline">Service charges</Link></li>
                    <li><Link href="#" className="hover:underline">Become a Sales Consultant</Link></li>
                </ul>
            </div>
            <div>
                <h4 className="font-bold mb-4">JUMIA INTERNATIONAL</h4>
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
    </footer>
  );
}

export default Footer;
