import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header */}
      <Header />

      {/* Main Content Placeholder */}
      <main className="flex-1 max-w-[1200px] mx-auto w-full px-4 py-10">
        <h2 className="text-2xl font-semibold">Welcome to Ecommerce Frontend</h2>
        <p className="text-gray-600 mt-2">
          Start building your homepage sections here. 
          Header and Footer are already loaded globally.
        </p>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
