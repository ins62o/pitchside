// 팬 매거진 지면이 함께 쓰는 사진과 특집 목록. 사진과 원고는 예시 자료이며 발행 전 실제 취재 자료로 교체한다.
export const photos = {
  cover: { src: '/images/magazine-cover.png', alt: '관중석에서 초록색 머플러를 들어 올린 축구 팬의 뒷모습' },
  objects: { src: '/images/magazine-objects.png', alt: '경기장 좌석 위의 머플러와 유니폼, 티켓 두 장' },
  stadium: { src: '/images/stadium.png', alt: '조명이 켜진 축구장과 저녁 하늘' },
  fans: { src: '/images/fans.png', alt: '같은 방향을 바라보며 응원하는 축구 팬들' },
}
export type Photo = typeof photos.cover

export const magazineTitle = '피치사이드 매거진'

// cover는 책 표지에 그대로 쓰는 완성 이미지(A4 세로 비율)다. 편집팀이 따로 디자인해 올린 파일이 들어가며,
// 관리자 페이지의 표지 업로드가 연결되기 전까지는 표지 자리에 예시 사진을 둔다.
type FeatureInput = { id: string; title: string; subtitle: string; label: string; photo: Photo; wide: Photo; gallery: Photo[]; cover?: Photo }
const feature = (input: FeatureInput) => ({ ...input, cover: input.cover ?? input.photo })

export const features = [
  feature({ id: 'saturday', title: '우리의 토요일', subtitle: '축구를 좋아하는 마음에 관하여', photo: photos.cover, wide: photos.fans, gallery: [photos.objects, photos.stadium, photos.fans], label: 'Fan culture' }),
  feature({ id: 'away-end', title: '어디든, 함께', subtitle: '90분보다 긴 원정의 기록', photo: photos.fans, wide: photos.cover, gallery: [photos.stadium, photos.objects, photos.cover], label: 'Away days' }),
  feature({ id: 'before-kickoff', title: '킥오프 전의 시간', subtitle: '경기장으로 향하는 마음', photo: photos.objects, wide: photos.stadium, gallery: [photos.cover, photos.fans, photos.stadium], label: 'Matchday' }),
  feature({ id: 'our-town', title: '우리 동네의 축구', subtitle: '유니폼을 입고 자라는 동네', photo: photos.stadium, wide: photos.fans, gallery: [photos.objects, photos.cover, photos.fans], label: 'Local football' }),
  feature({ id: 'after-whistle', title: '휘슬이 울린 뒤', subtitle: '끝나지 않은 경기장의 이야기', photo: photos.fans, wide: photos.stadium, gallery: [photos.cover, photos.objects, photos.stadium], label: 'After the game' }),
]
export type Feature = (typeof features)[number]

export const magazineUrl = (id: string) => `#/magazine/${id}`
