import AdvertiserSection from '../AdvertiserSection';

export default function AdvertiserSectionExample() {
  return (
    <div className="bg-background">
      <AdvertiserSection onSubmit={(data) => console.log('Ad submitted:', data)} />
    </div>
  );
}
