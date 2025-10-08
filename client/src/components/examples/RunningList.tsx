import RunningList from '../RunningList';

export default function RunningListExample() {
  const mockEvents = [
    {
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
    },
    {
      id: 2,
      organizerName: "이영희",
      date: "2025년 10월 16일 (목)",
      time: "오후 6:00",
      location: "연세대학교 운동장",
      maxParticipants: 8,
      currentParticipants: 3,
      distance: "3km",
      duration: "20분",
      status: "모집중"
    },
    {
      id: 3,
      organizerName: "박민수",
      date: "2025년 10월 17일 (금)",
      time: "오전 6:30",
      location: "고려대학교 중앙광장",
      maxParticipants: 12,
      currentParticipants: 9,
      distance: "7km",
      duration: "45분",
      status: "모집중"
    }
  ];

  return (
    <div className="bg-background">
      <RunningList events={mockEvents} />
    </div>
  );
}
