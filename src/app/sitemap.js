export default async function sitemap() {
  const baseUrl = 'https://fabian.tenzara.my.id';

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}

