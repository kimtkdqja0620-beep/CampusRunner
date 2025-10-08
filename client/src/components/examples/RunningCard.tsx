import RunningCard from '../RunningCard';

export default function RunningCardExample() {
  const mockEvent = {
    id: 1,
    organizerName: "김철수",
    date: "2025년 10월 15일 (수)",
    time: "오전 7:00",
    location: "서울대학교 정문",
    maxParticipants: 10,
    currentParticipants: 6,
    distance: "5km",
    duration: "30분",
    status: "모집중"
  };

  return (
    <div className="p-6 max-w-md">
      <RunningCard event={mockEvent} onJoin={(e) => console.log('Join clicked', e)} />
    </div>
  );
}
