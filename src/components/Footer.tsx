import { site } from "@/content/site";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-mu">
      <div className="mx-auto max-w-5xl px-5">© {new Date().getFullYear()} {site.name}. {site.location}. Demonstration data on this site is synthetic.</div>
    </footer>
  );
}
