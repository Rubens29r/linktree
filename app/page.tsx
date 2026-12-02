import Profile from "@/components/Profile";
import BoutonLien from "@/components/BoutonLien";
import Grain from "@/components/Grain";
import config from "@/data/config";

export default function Home() {
  const { links } = config;

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#0a0a0a] text-white px-5 pt-12 pb-10">
      <Grain />
      <div className="relative max-w-md mx-auto">
        {/* Photo, nom en tag, titre */}
        <Profile />

        {/* Les liens */}
        <ul className="mt-10 flex flex-col gap-3.5">
          {links.map((link) => (
            <BoutonLien key={link.title} link={link} />
          ))}
        </ul>

        <p className="mt-12 text-center text-[11px] tracking-[0.3em] text-white/35 lowercase">riag0to</p>
      </div>
    </main>
  );
}
