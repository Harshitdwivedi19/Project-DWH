import HologramJarvisAssistant from "@/components/pages/3d/HologramJarvisAssistant";

export const metadata = {
  title: "3D Holographic AI Assistant (JARVIS & FRIDAY) | DWH Tech Solutions",
  description: "Interactive 3D Holographic AI Assistant interface inspired by Iron Man's JARVIS & FRIDAY. Rotate 3D hologram avatar 360 degrees, select male/female voice avatar, and inquire about DWH Tech Solutions' services and 35% Founding Client Launch Offer.",
};

export default function ThreeDPage() {
  return (
    <main className="bg-[#050505] min-h-screen">
      <HologramJarvisAssistant />
    </main>
  );
}
