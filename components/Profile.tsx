import Image from "next/image";
import config from "@/data/config";
import { ROUGE, tag } from "@/components/polices";

// En-tête : grande photo ronde, le nom en tag rouge, puis titre et bio en petites capitales.
export default function Profile() {
  const { profile } = config;

  return (
    <div className="flex flex-col items-center text-center">
      <div className="relative w-44 h-44">
        <div className="absolute -inset-[4px] rounded-full ring-1 ring-white/30" />
        <div className="relative w-full h-full rounded-full overflow-hidden">
          <Image
            src={profile.avatar}
            alt={profile.name}
            fill
            priority
            sizes="200px"
            className="object-cover object-[50%_22%] scale-[1.75] origin-[50%_52%]"
          />
        </div>
      </div>

      <h1
        className={`${tag.className} relative z-10 mt-[18px] whitespace-nowrap text-[70px] leading-none`}
        style={{
          color: ROUGE,
          transform: "rotate(-6deg)",
          textShadow: "0 0 1px rgba(200,16,46,0.9), 0 0 18px rgba(200,16,46,0.35)",
        }}
      >
        {profile.name}
      </h1>

      <p className="mt-5 text-[11px] uppercase leading-[1.9] tracking-[0.32em] text-white/60">
        {profile.title}
        {profile.bio && (
          <>
            <br />
            {profile.bio}
          </>
        )}
      </p>
    </div>
  );
}
