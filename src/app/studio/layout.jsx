export const metadata = {
  title: "WarPrime Studio",
  description: "Private publishing workspace for WarPrime administrators.",
  alternates: {
    canonical: "/studio",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function StudioLayout({ children }) {
  return children;
}
