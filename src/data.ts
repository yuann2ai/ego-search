export const questions = [
  { title: '정보를 볼 때', options: ['디테일과 텍스트부터', '구조와 패턴부터'] },
  { title: '에너지가 터지는 구간', options: ['80→100% 정밀 마감', '0→80% 새 판 설계'] },
  { title: '문제를 풀 때', options: ['매뉴얼과 단계적 숙련', '다른 분야의 원리 가져오기'] },
  { title: '기억하는 방식', options: ['세부 내용을 바로 암기', '구조로 엮어 오래 보관'] },
  { title: '설득할 때', options: ['근거를 차례로 증명', '결론부터, 비유로'] },
  { title: '팀에서 원하는 자리', options: ['내부 설계와 리스크 방어', '대외 협상과 판 열기'] },
]

export const archetypes = {
  ARCH: { code: 'ARCH-01', title: '크로스 도메인 코어 아키텍트', bug: '논리 비약, 마감 디테일 부실', patch: '3줄 근거 덧붙이기, 80% 이후 위임' },
  OPER: { code: 'OPER-02', title: '정밀 마감 오퍼레이터', bug: '큰 그림 전환 피로, 백지 상태 부담', patch: '상위 뼈대를 먼저 확보' },
  FRNT: { code: 'FRNT-03', title: '매크로 대외 전략가', bug: '내부 병목과 세부 리스크 간과', patch: '내부 설계자에게 검증 위임' },
}

export function judge(a: number[]) {
  if (a[5] === 1) return archetypes.FRNT
  const core = a.slice(0, 5).reduce((s, v) => s + v, 0)
  return core >= 3 ? archetypes.ARCH : archetypes.OPER
}

export function gauges(a: number[]) {
  return [
    { label: '구조화', value: ((a[0] + a[3]) / 2) * 100 },
    { label: '개척', value: ((a[1] + a[2]) / 2) * 100 },
    { label: '직관 점프', value: a[4] * 100 },
    { label: '대외 지향', value: a[5] * 100 },
  ]
}