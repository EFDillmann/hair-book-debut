import SalonsList from '@/features/salons-list/components/SalonsList';

export default function Home() {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8 text-center">Hairbook - Encuentra tu salón</h1>
      <SalonsList />
    </div>
  );
}
