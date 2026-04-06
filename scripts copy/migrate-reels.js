const fs = require('fs');
const path = require('path');
const yaml = require('js-yaml');

// 1. Read existing Singleton data
const socialMediaFile = path.join(process.cwd(), 'src/content/social_media/index.yaml');
let reelsData = [];

if (fs.existsSync(socialMediaFile)) {
    try {
        const doc = yaml.load(fs.readFileSync(socialMediaFile, 'utf8'));
        if (doc && doc.reels) {
            reelsData = doc.reels;
        }
    } catch (e) {
        console.error("Error reading social_media/index.yaml:", e);
    }
} else {
    // Fallback if file doesn't exist, use hardcoded defaults to ensure we have content
    console.log("No existing social_media/index.yaml found. Using defaults.");
    reelsData = [
        { title: "Reel 1", video: "/videos/reels/reel-1.mp4", poster: "/videos/reels/img_1.png", link: "https://www.instagram.com/reels/DR66VFbkm0L/" },
        { title: "Reel 2", video: "/videos/reels/reel-2.mp4", poster: "/videos/reels/img_2.png", link: "https://www.instagram.com/reel/DMUx8q4R-BB/" },
        { title: "Reel 3", video: "/videos/reels/reel-3.mp4", poster: "/videos/reels/img_3.png", link: "https://www.instagram.com/reel/DPVyxaDgI75/" },
        { title: "Reel 4", video: "/videos/reels/reel-4.mp4", poster: "/videos/reels/img_4.png", link: "https://www.instagram.com/reel/DTuxxT0D0x6/" },
        { title: "Reel 5", video: "/videos/reels/reel-5.mp4", poster: "/videos/reels/img_5.png", link: "https://www.instagram.com/reels/DT7_G2Vk_Sd/" },
        { title: "Reel 6", video: "/videos/reels/reel-6.mp4", poster: "/videos/reels/img_6.png", link: "https://www.instagram.com/reel/DUaGZHNgZjs/" },
    ];
}

// 2. Clear and Create Reels Collection Directory
const reelsDir = path.join(process.cwd(), 'src/content/reels');
if (fs.existsSync(reelsDir)) {
    console.log("Cleaning existing reels directory...");
    fs.rmSync(reelsDir, { recursive: true, force: true });
}
fs.mkdirSync(reelsDir, { recursive: true });

// 3. Write individual files
reelsData.forEach((reel, index) => {
    // Slugify title or use index if title is generic
    let slug = reel.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    if (!slug) slug = `reel-${index + 1}`;

    // Ensure uniqueness
    if (fs.existsSync(path.join(reelsDir, `${slug}.yaml`))) {
        slug = `${slug}-${index + 1}`;
    }

    const yamlContent = `title: "${reel.title}"\nvideo: "${reel.video}"\nposter: "${reel.poster}"\nlink: "${reel.link}"\n`;

    fs.writeFileSync(path.join(reelsDir, `${slug}.yaml`), yamlContent);
    console.log(`Created reel: ${slug}.yaml`);
});
