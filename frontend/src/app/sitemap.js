export default function sitemap() {
  const base = "https://bhanurx100.vercel.app";
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    { url: `${base}/products/stayease`, changeFrequency: "monthly", priority: 0.8 },
  ];
}
