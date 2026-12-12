import BlogPage from "./BlogPage.astro";
import BlogIndexPage from "./BlogIndexPage.astro";
import HomePage from "./HomePage.astro";

export default {
  "@apostrophecms/home-page": HomePage,
  "@apostrophecms/blog-page:index": BlogIndexPage,
  "@apostrophecms/blog-page:show": BlogPage,
};
