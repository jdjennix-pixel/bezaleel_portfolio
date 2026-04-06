const fs = require('fs');

const posts = [
  {
    _type: 'blog',
    title: 'Engineering the Efficiency: How AI Identifies and Heals Business Bottlenecks',
    slug: { _type: 'slug', current: 'engineering-the-efficiency' },
    excerpt: 'In the modern enterprise, growth isn\'t just about scaling up; it\'s about identifying the invisible frictions that slow you down. Here\'s how our AI approach transforms bottlenecks into breakthroughs.',
    date: '2024-04-04',
    author: 'Abdul Razith',
    readTime: '5 min read',
    category: 'AI Solutions',
    content: [
      {
        _type: 'block',
        children: [{ _type: 'span', text: 'Every business has them: the subtle, repetitive tasks that drain your team\'s energy. The leads that slip through the cracks because a follow-up was missed. The outdated workflows that frustrate your customers and inflate your costs. We call these Bottlenecks.' }],
        style: 'normal',
        markDefs: []
      },
      {
        _type: 'block',
        children: [{ _type: 'span', text: 'In my work at Bezaleel Creation, I’ve seen how these bottlenecks act as a ceiling for growth. You can hire more people, you can spend more on marketing, but if your core processes are manual and fragmented, you\'re merely accelerating into a wall.' }],
        style: 'normal',
        markDefs: []
      },
      {
        _type: 'block',
        children: [{ _type: 'span', text: 'Autonomous AI Systems' }],
        style: 'h3',
        markDefs: []
      },
      {
        _type: 'block',
        children: [{ _type: 'span', text: 'AI is often marketed as a "magic wand" for productivity. But true efficiency doesn\'t come from just using an LLM to write emails. It comes from orchestration.' }],
        style: 'normal',
        markDefs: []
      }
    ]
  },
  {
    _type: 'blog',
    title: 'The Technical Co-Founder Advantage: Why Strategy Beats Speed in AI Development',
    slug: { _type: 'slug', current: 'technical-co-founder-advantage' },
    excerpt: 'Building AI products is a marathon of strategic decisions, not a sprint of features. Discover why the Technical Co-Founder model is the only way to build sustainable enterprise value.',
    date: '2024-04-03',
    author: 'Abdul Razith',
    readTime: '6 min read',
    category: 'Founders Lab',
    content: [
      {
        _type: 'block',
        children: [{ _type: 'span', text: 'When companies decide to build an AI product, the default move is often to hire an agency. You give them a list of features, they give you a quote, and three months later, you have an app.' }],
        style: 'normal',
        markDefs: []
      },
      {
        _type: 'block',
        children: [{ _type: 'span', text: 'But AI isn\'t a standard software build. It\'s a living ecosystem of models, prompts, and data pipelines. An agency finishes the project when the code is shipped. A Technical Co-Founder is just getting started.' }],
        style: 'normal',
        markDefs: []
      }
    ]
  }
];

fs.writeFileSync('sanity-blog-posts.json', JSON.stringify(posts, null, 2));
console.log('JSON generated successfully.');
