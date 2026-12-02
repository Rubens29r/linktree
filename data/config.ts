// ============================================
// 📝 CONFIGURATION CENTRALE - Modifie ici tes infos !
// ============================================

export interface Link {
  title: string;
  url: string; // "#" = pas encore ouvert : le bouton affiche « bientôt »
  logo?: string; // Logo à droite du bouton (noms dans components/Logos.tsx)
  tampon?: string; // Tampon rouge qui tremble sur le bouton (ex. « Toujours à vendre »)
}

export interface Profile {
  name: string;
  title: string;
  bio?: string;
  avatar: string;
}

export interface Config {
  profile: Profile;
  links: Link[];
}

// ============================================
// 🎨 CONFIGURATION - Personnalise tout ici !
// ============================================

const config: Config = {
  // 👤 Ton profil (le nom s'affiche en tag rouge)
  profile: {
    name: "Riag0to",
    title: "Créateur de contenu",
    bio: "Passionné d'auto",
    avatar: "/avatar.jpg", // Place ton image dans /public/avatar.jpg
  },

  // 🔗 Tes liens, dans l'ordre d'affichage
  links: [
    {
      title: "Ma chaîne YouTube",
      url: "https://www.youtube.com/@Riagot0",
      logo: "youtube",
    },
    {
      title: "Mon TikTok",
      url: "https://www.tiktok.com/@riagot0",
      logo: "tiktok",
    },
    {
      title: "Mon Instagram",
      url: "https://www.instagram.com/riag0to/",
      logo: "instagram",
    },
    {
      title: "Groupe Citroën C3 Crew",
      url: "https://t.me/citroenC3_crew",
      logo: "telegram",
    },
    {
      title: "Mon annonce",
      url: "https://www.leboncoin.fr/ad/voitures/3311005569",
      logo: "leboncoin",
      tampon: "Toujours à vendre",
    },
    {
      title: "Groupe Roulibre",
      url: "#",
    },
  ],
};

export default config;
