import { Instagram } from "@/components/icons/instagram";
import { LinkedIn } from "@/components/icons/linkedin";
import SocialIcon from "@/components/ui/SocialIcon";
import Image from "next/image";
export default function Home() {
    return (
        <main className="w-full flex items-center flex-col gap-6 justify-center min-h-screen p-4">
            <Image
                src="/masters.png"
                alt="Carpe Diem Logo"
                width={300}
                height={300}
            />
            <h1 className="text-5xl">COMING SOON</h1>
            <p className="text-2xl">Fuck you Bono</p>
            <p className="text-xl">send him some hate at</p>
            <div className="flex flex-row gap-2">
                <SocialIcon
                    icon={Instagram}
                    href="https://www.instagram.com/jono_bourne"
                    label="instagram"
                />
                <SocialIcon
                    icon={LinkedIn}
                    href="https://www.linkedin.com/in/jonathon-bourne-a8a355196/"
                    label="linkedin"
                />
            </div>
        </main>
    );
}
