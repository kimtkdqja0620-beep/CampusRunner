import CreateRunForm from '../CreateRunForm';

export default function CreateRunFormExample() {
  return (
    <div className="p-6 bg-background">
      <CreateRunForm onSubmit={(data) => console.log('Form submitted:', data)} />
    </div>
  );
}
