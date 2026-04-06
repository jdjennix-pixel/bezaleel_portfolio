const fs = require('fs');
const path = require('path');

// 1. Migrate Brands
const brands = [
    { name: "KC", src: "/images/client_logo/KC_logo.png" },
    { name: "Make & More", src: "/images/client_logo/make&more_logo.png" },
    { name: "Move In Dubai", src: "/images/client_logo/move_in_dubai_logo.png" },
    { name: "Pure Sure Farms", src: "/images/client_logo/pure_sure_farms_logo.png" },
    { name: "Reenstar", src: "/images/client_logo/reenstar_logo.png" },
    { name: "Sera", src: "/images/client_logo/sera_logo.png" },
    { name: "Spic", src: "/images/client_logo/spic_logo.png" },
    { name: "Spicesome", src: "/images/client_logo/spicesome_logo.png" },
    { name: "Trixx Events", src: "/images/client_logo/trixx_events_logo.png" },
    { name: "Media Masons", src: "/images/client_logo/media_masons_logo.png" },
];

const clientsDir = path.join(process.cwd(), 'src/content/clients');
if (!fs.existsSync(clientsDir)) fs.mkdirSync(clientsDir, { recursive: true });

brands.forEach(brand => {
    // Keystatic slug logic: lowercase, dashes
    const slug = brand.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    const yamlContent = `name: "${brand.name}"\nlogo: "${brand.src}"\n`;

    fs.writeFileSync(path.join(clientsDir, `${slug}.yaml`), yamlContent);
    console.log(`Created client: ${slug}.yaml`);
});

// 2. Migrate Reels (Singleton)
const reels = [
    { title: "Reel 1", src: "/videos/reels/reel-1.mp4", poster: "/videos/reels/img_1.png", link: "https://www.instagram.com/reels/DR66VFbkm0L/" },
    { title: "Reel 2", src: "/videos/reels/reel-2.mp4", poster: "/videos/reels/img_2.png", link: "https://www.instagram.com/reel/DMUx8q4R-BB/" },
    { title: "Reel 3", src: "/videos/reels/reel-3.mp4", poster: "/videos/reels/img_3.png", link: "https://www.instagram.com/reel/DPVyxaDgI75/" },
    { title: "Reel 4", src: "/videos/reels/reel-4.mp4", poster: "/videos/reels/img_4.png", link: "https://www.instagram.com/reel/DTuxxT0D0x6/" },
    { title: "Reel 5", src: "/videos/reels/reel-5.mp4", poster: "/videos/reels/img_5.png", link: "https://www.instagram.com/reels/DT7_G2Vk_Sd/" },
    { title: "Reel 6", src: "/videos/reels/reel-6.mp4", poster: "/videos/reels/img_6.png", link: "https://www.instagram.com/reel/DUaGZHNgZjs/" },
];

const socialDir = path.join(process.cwd(), 'src/content/social_media');
if (!fs.existsSync(socialDir)) fs.mkdirSync(socialDir, { recursive: true });

let reelsYaml = "reels:\n";
reels.forEach(reel => {
    reelsYaml += `  - title: "${reel.title}"\n    video: "${reel.src}"\n    poster: "${reel.poster}"\n    link: "${reel.link}"\n`;
});

fs.writeFileSync(path.join(socialDir, 'index.yaml'), reelsYaml);
console.log('Created social_media/index.yaml with 6 reels');
