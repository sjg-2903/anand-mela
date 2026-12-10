import type { MetadataRoute } from "next";
import { siteUrl } from "@/config/siteConfig";

const routes = [
  "/",
  "/about-anandmela",
  "/about-ssf",
  "/experience",
  "/games-activities",
  "/food-stalls",
  "/cultural-performances",
  "/get-involved",
  "/volunteer",
  "/stall-registration",
  "/donations",
  "/alumni-connect",
  "/sponsorship",
  "/impact",
  "/previous-editions",
  "/gallery",
  "/clubs",
  "/faqs",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return routes.map((path) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: now,
    changeFrequency: path === "/" ? "daily" : "weekly",
    priority: path === "/" ? 1 : path === "/sponsorship" || path === "/volunteer" ? 0.9 : 0.7,
  }));
}
