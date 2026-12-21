import type { Experience } from '@/types/experience';
export const occasions = [
  {
    id: 'awards',
    kind: '시즌',
    day: '연말 모임',
    who: '친구와',
    title: '올해를 돌아보는 연말 수다',
    description: '올해의 기억을 하나씩 꺼내 놓고, 내년의 우리를 미리 그려봐요.',
    minutes: 45,
    supplies: '따뜻한 음료',
    steps: [
      '올해 가장 기억에 남는 순간을 한 사람씩 이야기해요.',
      '가장 즐거웠던 일과 아쉬웠던 일을 하나씩 나눠요.',
      '내년에 하고 싶은 일을 각자 하나씩 말하고, 함께할 약속 하나를 정해요.',
    ],
  },
  {
    id: 'tree',
    kind: '시즌',
    day: '크리스마스',
    who: '연인과',
    title: '둘만 아는 올해의 장면 맞히기',
    description: '올해 함께 찍은 사진에서 둘만 아는 순간을 꺼내 이야기해요.',
    minutes: 60,
    supplies: '휴대폰 사진첩',
    steps: [
      '각자 올해 함께 찍은 사진 세 장을 몰래 골라요.',
      '한 장씩 보여주며 어떤 날이었는지 서로 맞혀 봐요.',
      '가장 다시 가고 싶은 순간을 하나 뽑아 내년에 또 하기로 약속해요.',
    ],
  },
  {
    id: 'cake',
    kind: '기념일',
    day: '생일',
    who: '가족과',
    title: '생일 주인공의 인생 인터뷰',
    description:
      '늘 듣던 가족 이야기에서 한 걸음 더 들어가, 그 사람의 목소리로 추억을 남겨요.',
    minutes: 30,
    supplies: '휴대폰, 옛 사진 한 장',
    steps: [
      '주인공이 좋아하는 옛 사진 한 장을 함께 골라요.',
      '“이때 하루만 다시 살 수 있다면 뭘 하고 싶어?”라고 물어봐요. 괜찮다고 하면 목소리도 녹음해요.',
      '가장 기억에 남는 말을 사진과 함께 가족 앨범에 남기고 오늘 사진도 한 장 더해요.',
    ],
  },
  {
    id: 'sun',
    kind: '시즌',
    day: '새해 첫날',
    who: '혼자',
    title: '새해의 나에게 보내는 음성 편지',
    description:
      '지금의 목소리로 한 해의 기대를 담고, 다음 새해에 다시 들어요.',
    minutes: 20,
    supplies: '휴대폰',
    steps: [
      '창가에 앉아 오늘 날짜와 눈앞의 풍경을 말하며 녹음을 시작해요.',
      '올해 꼭 지키고 싶은 작은 즐거움 하나와 미래의 나에게 묻고 싶은 질문을 담아요.',
      '녹음 파일에 오늘 날짜를 붙이고 내년 첫날에 들어볼 수 있게 알림을 설정해요.',
    ],
  },
  {
    id: 'record',
    kind: '기념일',
    day: '만난 지 1주년',
    who: '연인과',
    title: '우리의 첫해를 담은 플레이리스트',
    description: '처음 만난 날부터 오늘까지, 둘의 이야기를 여섯 곡으로 엮어요.',
    minutes: 45,
    supplies: '음악 앱, 이어폰이나 스피커',
    steps: [
      '처음 만난 날, 가장 많이 웃은 날, 오늘에 어울리는 곡을 각자 골라요.',
      '한 곡씩 번갈아 들려주며 노래를 고른 이유를 나눠요.',
      '두 사람이 함께 정한 제목과 사진으로 재생 목록을 완성해요.',
    ],
  },
  {
    id: 'letter',
    kind: '기념일',
    day: '졸업식',
    who: '친구와',
    title: '졸업 앨범에 없는 한 페이지',
    description:
      '매점 단골 메뉴부터 쉬는 시간 농담까지, 잊기 아까운 일상을 모아요.',
    minutes: 40,
    supplies: '공유 메모, 학창 시절 사진',
    steps: [
      '함께 쓰는 메모에 ‘우리 반 유행어’, ‘늘 걷던 길’, ‘최애 간식’을 적어요.',
      '각자 한 칸씩 채우고 그때를 떠올리게 하는 사진을 붙여요.',
      '마지막 줄에 다음에 만날 날짜를 적고 완성한 페이지를 나눠 가져요.',
    ],
  },
  {
    id: 'flower',
    kind: '시즌',
    day: '봄나들이',
    who: '가족과',
    title: '같은 봄, 서로 다른 시선',
    description: '한자리에 서서 각자 발견한 봄을 찍고 가족 사진전을 열어요.',
    minutes: 50,
    supplies: '카메라가 있는 휴대폰',
    steps: [
      '산책 중 마음에 드는 곳에서 다 같이 잠깐 멈춰요.',
      '한 사람씩 휴대폰을 돌려 가며 자기 눈에 제일 먼저 들어온 봄을 찍어요.',
      '서로의 사진을 돌려 보고 가장 다른 두 장을 나란히 놓아 배경화면으로 만들어요.',
    ],
  },
  {
    id: 'moon',
    kind: '기념일',
    day: '나의 생일',
    who: '혼자',
    title: '지난 1년의 작은 성공 전시회',
    description:
      '내가 해낸 사소한 일들을 돌아보고 나에게 축하 한마디를 건네요.',
    minutes: 30,
    supplies: '휴대폰 사진첩, 메모장',
    steps: [
      '사진첩에서 처음 해 본 일, 꾸준히 해 온 일, 잘 쉬었던 날을 한 장씩 찾아요.',
      '사진을 보며 그때의 기분을 떠올리고 스스로에게 축하 한마디를 건네요.',
      '세 장을 생일 앨범에 모으고 다음 생일까지 한 번 더 해 보고 싶은 일을 골라요.',
    ],
  },
] as const;
export type Occasion = (typeof occasions)[number];

export function toExperience(item: Occasion): Experience {
  return {
    id: 'occasion-' + item.id,
    title: item.title,
    description: [item.day, item.who, item.description].join(' · '),
    duration: 'short',
    minutes: item.minutes,
    estimatedCost: 0,
    quests: ['준비물 · ' + item.supplies, ...item.steps],
  };
}
