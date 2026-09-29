import React from 'react';

const posts = [
  {
    id: 1,
    date: "1 month ago",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7496400713204318208/",
    text: "For over a decade, most of my product strategy was tied to upsells, conversion funnels, and subscription hooks. It's been a truly refreshing perspective shift. For the first time in a long while, I get to build purely for the user, creating applications where the only goal is adding real value, with zero paywalls in the way...\n\nThese first 30 days have been all about listening, learning, and laying the groundwork."
  },
  {
    id: 2,
    date: "2 months ago",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7485782696061837312/",
    text: "I’m thrilled to share that I’ve joined HCA Healthcare - India as Director of Product Engineering!!!\n\nHCA Healthcare - India plays an incredible role in shaping the future of healthcare technology, and I’m eager to contribute to building systems that ultimately improve patient lives and empower care teams."
  },
  {
    id: 3,
    date: "2 months ago",
    link: "https://www.linkedin.com/feed/update/urn:li:activity:7485298478621970432/",
    text: "As my chapter at Experian comes to a close last Friday, I’ve been reflecting on the incredible journey over the last couple of years. Joining during a foundational phase to help build and scale the product engineering team in Hyderabad has been an immensely rewarding experience."
  }
];

export default function LinkedInPosts() {
  return (
    <section className="py-12">
      <div className="flex items-center gap-3 mb-8">
        <svg className="w-8 h-8 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
          <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
        </svg>
        <h2 className="text-3xl font-semibold text-cloud-900">Latest from LinkedIn</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {posts.map((post) => (
          <a
            key={post.id}
            href={post.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block glass-panel p-6 hover:-translate-y-1 transition-transform duration-300"
          >
            <div className="text-sm text-cloud-500 mb-3">{post.date}</div>
            <p className="text-cloud-800 text-sm leading-relaxed mb-4 line-clamp-4">
              {post.text}
            </p>
            <div className="text-blue-600 text-sm font-medium hover:underline">
              Read on LinkedIn &rarr;
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
