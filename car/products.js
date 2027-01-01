// 은행 자동차대출 금리 (각 은행 공식 상품 페이지, 조회 2027-01-01: 카카오뱅크만 새로 확인. 하나는 2026-12-15 값. 신한은 페이지가 스크립트 전용이라 10-01 값, KB는 12-01 상세 미표시라 11-15 값). 모두 변동금리·서울보증 보증서 담보.
// 은행마다 예시 조건(기간·신용등급)이 달라 단순 비교는 참고만. 바뀌면 이 파일만 고친다.
const CAR_PRODUCTS = {
  updated: '2027-01-01',
  list: [
    { bank: '신한', name: 'MY CAR 신차 대출', target: '신차', rate: '5.31~6.31%', min: 5.31, term: '120개월', url: 'https://m.shinhan.com/mw/fin/pg/PR0504S0100F01?mid=220011114007&pid=S615122400' },
    { bank: '하나', name: '1Q오토론', target: '신차·중고차', rate: '5.541~6.943%', min: 5.541, term: '신차 120·중고 60개월', url: 'https://www.kebhana.com/cont/mall/mall08/mall0802/mall080202/1420315_115196.jsp' },
    { bank: 'KB국민', name: '매직카대출 (신차)', target: '신차', rate: '5.89~7.20%', min: 5.89, term: '120개월', url: 'https://obank.kbstar.com/quics?page=C103573&prcode=LN20000107' },
    { bank: '카카오뱅크', name: '중고차 구매대출', target: '중고차', rate: '4.81~9.427%', min: 4.81, term: '60개월', url: 'https://kakaobank.com/products/autoLoan' },
    { bank: '신한', name: 'MY CAR 중고차 대출', target: '중고차', rate: '5.31~6.32%', min: 5.31, term: '60개월', url: 'https://m.shinhan.com/mw/fin/pg/PR0504S0100F01?mid=220011114007&pid=S615122500' },
    { bank: 'KB국민', name: '매직카대출 (중고차)', target: '중고차', rate: '6.89~8.19%', min: 6.89, term: '60개월', url: 'https://obank.kbstar.com/quics?page=C103573&prcode=LN20000108' },
    { bank: '캐피탈', name: '제조사 신차 할부', target: '신차', rate: '차종별 프로모션 (무이자~)', min: null, term: '—', url: '' },
  ],
};
