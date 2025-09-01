import RandomStreetView from "@/components/random-street-view";

export default function Home() {
  return (
    <main>
      <h1 className="text-2xl font-bold mb-6 fixed">Random Street View Game</h1>
      <RandomStreetView />
    </main>
  );
}
