import Navbar from "../components/navigation/page";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar />
      {/* pt-16 ensures desktop content starts below the 64px navbar.
        pb-20 ensures mobile content isn't hidden by the bottom bar.
      */}
      <div className="pt-0 md:pt-16 pb-20 md:pb-0">{children}</div>
    </div>
  );
}
