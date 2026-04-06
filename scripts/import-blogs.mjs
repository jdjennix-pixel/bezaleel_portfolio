import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Sanity Import Script for Blog Posts
const PROJECT_ID = '44gb2ebh';
const DATASET = 'production';

// Use the token from env (SANITY_API_TOKEN or SANITY_API_READ_TOKEN)
const TOKEN = process.env.SANITY_API_TOKEN || process.env.SANITY_API_READ_TOKEN;

if (!TOKEN) {
  console.error('❌ Missing SANITY_API_TOKEN environment variable.');
  console.error('   Run: $env:SANITY_API_TOKEN="your-write-token"; node scripts/import-blogs.mjs');
  process.exit(1);
}

const dataPath = path.join(__dirname, '..', 'src', 'sanity', 'data', 'blog-posts.json');
const blogData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const mutations = blogData.map(doc => ({
  createOrReplace: doc
}));

const url = `https://${PROJECT_ID}.api.sanity.io/v2021-06-07/data/mutate/${DATASET}`;

console.log('🚀 Migrating blog posts to Sanity...');

try {
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${TOKEN}`,
    },
    body: JSON.stringify({ mutations }),
  });

  const result = await response.json();

  if (!response.ok) {
    console.error('❌ Import failed:');
    console.error(JSON.stringify(result, null, 2));
    if (result.error && result.error.type === 'unauthorized') {
      console.log('\n💡 Tip: Your token might not have WRITE permission. Please provide a Write Token.');
    }
    process.exit(1);
  }

  console.log(`✅ Successfully imported ${blogData.length} blog posts to Sanity!`);
  result.results?.forEach(r => {
    console.log(`  → ${r.id} (${r.operation})`);
  });
  console.log('\n🔗 View: http://localhost:3000/blog');
} catch (error) {
  console.error('❌ Critical error during migration:');
  console.error(error);
  process.exit(1);
}
