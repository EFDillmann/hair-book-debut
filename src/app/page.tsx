import Header from '@/features/common/components/Header';
import SalonsList from '@/features/salons-list/components/SalonsList';

export default function Home() {
  return (
    <div className="container mx-auto py-8 px-4">
      <Header />
      <SalonsList />
    </div>
  );
}
