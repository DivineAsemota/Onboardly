import Link from "next/link"
import ObNoText from "@/public/ObNoText.svg"
import Image from "next/image"

export default function NavBar(){
    return(
            <nav className="bg-white p-4 text-blue-300">
                <div className="container mx-auto flex justify-between items-center">
                    <Link href="/" className="text-xl font-bold" >
                        <Image 
                            src={ObNoText} 
                            alt="Picture of Logo"
                            width={100}
                            height={100}
                        />
                    </Link>          
                        <ul className="flex space-x-4">
                            <li>
                                <Link href="/Features">Features</Link>
                            </li>
                            <li>
                                <Link href="/how-it-works">How it works</Link>
                            </li>
                            <li>
                                <Link href="/Pricing">Pricing</Link>
                            </li>
                            <li>
                                <Link href="/get-started">Get Started</Link>
                            </li>
                        </ul>
                </div>
            </nav>        
    )
}