export interface NavItem {
  name: string;
  href: string;
}

export const navigationItems: NavItem[] = [
  { name: "About", href: "/#about" },
  { name: "Experience", href: "/#experience" },
  { name: "Skills", href: "/#skills" },
  { name: "GitHub", href: "/#github" },
  { name: "Projects", href: "/#projects" },
  { name: "Certificates", href: "/#certificates" },
  { name: "Contact", href: "/#contact" },
];

export const leftLinks = navigationItems.filter((i) => ["About", "Experience", "Skills"].includes(i.name));
export const rightLinks = navigationItems.filter((i) => ["GitHub", "Projects", "Contact"].includes(i.name));

// vertical span of the floating pill (top-4 + ~60px height) in viewport px
export const PILL_TOP = 16;
export const PILL_BOTTOM = 76;
export const SCROLL_TOP_ZONE = 24;
export const SCROLL_DELTA_THRESHOLD = 12;
export const FLUID_EASE = "duration-[420ms] ease-[cubic-bezier(0.32,0.72,0,1)] motion-reduce:transition-none";
