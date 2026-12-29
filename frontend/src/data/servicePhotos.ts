interface ServicePhoto {
  src: string;
  alt: string;
}

const photo = (slug: string, alt: string): ServicePhoto => ({
  src: `/service-images/${slug}.webp`,
  alt,
});

export const servicePhotos: Readonly<Record<string, ServicePhoto | undefined>> = {
  "agentic-ai": photo("agentic-ai", "Operations team reviewing an AI workflow with a human approval step"),
  "performance-marketing": photo("performance-marketing", "Paid media analyst comparing ad creatives and conversion trends"),
  "chatgpt-ads": photo("chatgpt-ads", "Laptop showing an example sponsored placement beneath an AI answer"),
  "social-media-management": photo("social-media-management", "Creative team filming a vertical product reel on a smartphone"),
  "seo-aeo-geo": photo("seo-aeo-geo", "Search specialist comparing search results with an AI answer and its sources"),
  "event-management": photo("event-management", "Event crew coordinating a live show from the production desk"),
  "ai-video-production": photo("ai-video-production", "Video editor reviewing product shots and a timeline in a post-production suite"),
  "web-development": photo("web-development", "Developer testing the same responsive website on a monitor and a phone"),
  "app-development": photo("app-development", "Developer testing an appointment-booking app on a smartphone"),
  "game-development": photo("game-development", "Game developer testing a platform game with a controller"),
  "ai-agent-development": photo("ai-agent-development", "Support engineer testing a voice and messaging assistant"),
  "custom-software-development": photo("custom-software-development", "Engineer and operations manager reviewing a custom CRM pipeline"),
};
