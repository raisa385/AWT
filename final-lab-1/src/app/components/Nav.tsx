import Link from "next/link";



export default function Nav(){
    return (
        <div>
            <nav className="nav-bar">
                <Link href="/Home">Home</Link>
                <Link href="/About">About</Link>
                <Link href="/Product">Product</Link>
            </nav>
        </div>
    )
}