const config = {
  extraRoutes: {
    feed: "/feed.xml",
    sitemap: "/sitemap.xml",
    "opengraph-image": "/opengraph-image",
    "projects.$slug.opengraph-image": "/projects/[slug]/opengraph-image",
  },
};

export default config;
