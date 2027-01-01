# 한눈 계산기 정기 업데이트 (매달 1일·15일)

사용자 지시(2026-09-26): 계산기 사이트는 2주 단위로 업데이트한다.

## 확인할 것
1. **보금자리론** (매달 1일 공시): https://www.hf.go.kr/ko/sub01/sub01_01_04.do → `loan/rates.js`의 bogeumjari.product 금리(아낌e, u·t, 만기 10~50년). 2026-11-30부터 hf.go.kr 전체가 bank.hf.go.kr로 리다이렉트된다: `https://bank.hf.go.kr/` GET으로 쿠키를 받은 뒤 같은 쿠키로 `POST /ns/cc/selBoGuemRateNot` (JSON `{"inqBasisDy":"YYYYMMDD"}`) → ebgm(아낌e)·ubgm(u·t) 금리
2. **디딤돌·신생아 특례**: https://nhuf.molit.go.kr 상품 안내(금리표·한도·우대) → `loan/rates.js` didimdol, newborn
3. **은행 자동차대출**: `car/products.js`의 각 url (target에 신차·중고차 구분을 꼭 적는다 — 화면 표가 이것으로 나뉜다)(신한 MY CAR, 하나 1Q오토론, KB 매직카, 카카오뱅크) 금리 범위·최저금리
4. **근로·자녀장려금**: 국세청 장려금 안내(신청 기간, 기준 변경), 해가 바뀌면 귀속연도·기한 문구 수정 (`eitc/index.html`, `eitc/calc.js`)
5. **자동차 취득세 감면**: 전기차 한도 2027년 90만·2028~29년 70만(2026-12-29 국회 통과. 공포 여부 확인), 경차 75만원(2027-12-31)
6. **한국은행 기준금리** (https://www.bok.or.kr/portal/singl/baseRate/list.do?dataSeCd=01&menuNo=200643) → `rent/calc.js` 맨 위 BOK(rate, updated). 전환율 상한 = min(10, 기준금리+2)
7. **4대보험 요율·간이세액표** → `salary/calc.js`. 국민연금 기준소득월액 상·하한은 매년 7월 변경(2026.7~ 659만/41만), 건강·장기요양은 매년 1월(2027년 국민연금 10%·건강 7.19%·장기요양 0.9994%·고용 실업급여 2.0% 반영됨, 국민연금은 해마다 0.5%p 인상), 간이세액표(소득세법 시행령 별표2)가 개정되면 `salary/table.js` 교체
8. **퇴직소득세**(소득세법 제48·55조) 개정 여부 → `severance/calc.js`
9. **청약 가점**(주택공급에 관한 규칙 별표1·제23조) → `subscription/`. 만 30세 이상 자녀 등재 1년→3년은 국토교통부령 제1635호(2026-11-24 공포) 부칙에 따라 공포 1년 뒤 시행 → 2027-11-24 전후 업데이트에서 문구를 3년으로 수정

10. **실업급여·육아휴직**(고용보험법 시행령, 최저임금 매년 1월) → `unemployment/calc.js`·`parental-leave/calc.js` RATES
11. **취득세·양도세**(지방세법, 소득세법, 조정대상지역 지정·해제, 다주택 중과·세제개편안 국회 통과 여부) → `acquisition-tax/calc.js`·`capital-gains/calc.js`
12. **중개보수**(공인중개사법 시행규칙 별표) → `brokerage/calc.js`
13. **연말정산**(소득세법·조특법 개정, 자녀세액공제 나이 부칙, 카드 공제 한도) → `year-end-tax/calc.js`. 해가 바뀌면 귀속연도 갱신
14. **최저시급**(매년 8월 고시, 1월 시행: 2027년 10,700원 반영됨) → `hourly/calc.js` HOURLY. 해가 바뀌면 기본 시급 교체
15. **롱테일 페이지 다시 만들기** — 위 1~14에서 `salary`·`acquisition-tax`·`hourly`·`brokerage`의 calc.js(요율·최저시급·세율)를 하나라도 고쳤으면 반드시 `node gen/longtail.js`를 실행해 연봉별·집값별·근무시간별·금액별 페이지 230쪽과 sitemap.xml 생성분을 다시 만들고 `node gen/test.js`로 확인한다. 생성 페이지를 손으로 고치지 말고 `gen/longtail.js`를 고친다.
16. **차량 가격표** → `car/models.js`: 각 차종 `src`(제조사 공식 가격표·가격 페이지)를 열어 트림 가격이 바뀌었으면 고치고 `checked`·맨 위 `updated`를 오늘로. 연식 변경·신차 출시·단종은 차종을 넣고 뺀다(공식 가격을 확인 못 하면 넣지 않는다). 현대·제네시스는 공식 가격표, 기아 `kia.com/kr/vehicles/<차종>/price`, KGM 견적 API의 가격표 PDF, 르노 `renault.co.kr/upload/asset/price/price_*_YYYYMM.pdf`, 쉐보레 e-catalog 가격표, 수입차는 각 사 가격표 PDF·구성기. 개소세 인하(3.5%) 종료·연장 공지가 나오면 가격이 일괄로 바뀌니 반드시 전부 다시 확인한다. 수입차 출처: BMW 가격표 PDF(bmwfinancial.co.kr/bmw/bmw-pricelist-pdf/), 벤츠 mercedes-benz.co.kr 가격표 PDF, 미니 mini.co.kr 전체 가격 PDF, 테슬라 tesla.com/ko_kr/<모델>/design, BYD bydauto.kr/purchase/build-my-car/<모델>, 볼보 volvocars.com/kr/cars/<모델>/ 소비자 판매가격, 폴스타 polestar.com/kr/configure/<모델>/, 아우디 audi.co.kr 구성기(omnigraph.audi.com 데이터), 폭스바겐 모델별 Price List PDF, 포르쉐 porsche.com/korea/ko/models/, 렉서스 lexus.co.kr/data/json/common_gnb_data.php(2026-11-12 개편 후, 옛 getData_models.php는 데이터 없음), 토요타 toyota.co.kr 내 차 만들기, 혼다 auto.hondakorea.co.kr(개소세 5% 기준), 지프 configurator.jeep.co.kr, 푸조 configurator.epeugeot.co.kr, 포드·링컨 flak.co.kr, 캐딜락 cadillac.co.kr(5% 기준), 랜드로버 가격표 PDF(블랙박스·하이패스 포함가), GMC gmckorea.co.kr. 제네시스 가격표 PDF는 `POST genesis.com/wsvc/kr/api/v2/download-center/pdfview`의 `file_key`로 받는다. 하이브리드 개소세 감면은 2026-12-31 종료(르노·KGM 하이브리드는 12월 가격표의 세제혜택 전 가격이라 1월 가격표로 재확인). 수입 전기차는 ev.or.kr 표에서 "(단종)"이 아닌 키만 연결한다(BYD는 현재 전부 단종 표시라 미연결).
17. **전기차 보조금** → `car/ev_subsidy.js`: 무공해차 통합누리집(https://ev.or.kr) 구매보조금(페이지 스크립트가 암호화돼 curl 불가. Chrome에서 지자체 아코디언(`#accHeader_<코드>`)을 펼치면 `agGrid.getGridApi(#carGrid_<코드>)`로 {maker, model, gov, local}(만원)을 읽을 수 있다. 161곳을 한 번에 돌리면 탭이 멈추니 몇십 곳씩 나눠서, 읽은 그리드는 바로 `api.destroy()`로 지운다 — 펼친 그리드가 쌓이면 DOM이 10만 개를 넘어 탭이 멈춤) → 차종별 보조금(국비/지방비, 시·군별)을 다시 받아 `asOf`를 바꾼다. 새 전기차 트림은 `car/models.js` 트림의 `ev` 키(보조금 표의 제조사|차종 이름)를 이어 준다. 2027-01-01에는 2027년 공고가 0건이라 2026년 단가를 유지하고 "2026년 금액" 문구를 달았다 → 공고가 나오면 다시 받고 `gen/car.js`·`car/index.html`의 그 문구를 지운다.
18. **여신금융협회 금리 공시** (https://gongsi.crefia.or.kr → 자동차할부·자동차리스): 신차 할부 평균 실제금리 → `car/models.js` assume.loan, 중고차 평균금리 → assume.usedLoan, 운용리스 월 리스료(보증금·잔존 30% 기준)와 비교해 assume.lease가 크게 어긋나지 않는지 확인. 렌트 금리(assume.rent)와 보험·세금·정비(assume.extra)는 가정값이라 그대로 두되 문구 유지.
19. **차종별 페이지 다시 만들기** — 16~18에서 하나라도 고쳤으면 `node gen/car.js` → `node car/test.js`. 생성 페이지(`car/<차종>/`, `car/list/`)는 손으로 고치지 않는다. `gen/longtail.js`와 따로 돌아가며 sitemap.xml의 `<!-- car -->` 구간만 바꾼다.
20. **주담대 규제·은행 금리** → `loan/rates.js`. REG: 금융위원회 보도자료(스트레스 DSR·가계부채 대책)·국토부 규제지역 지정/해제로 LTV·가격별 한도·스트레스 금리(수도권 3.0, 지방 0.75)를 고친다. 지방 주담대 스트레스 금리 0.75%p는 2027-06-30 종료 예정이니 연장 여부 확인. BANKS: 은행연합회 가계대출금리 비교공시(https://portal.kfb.or.kr/compare/loan_household_new.php, 분할상환 주담대·신규취급액, 매달 말 공시)의 은행별 평균금리. curl: `POST /compare/loan_household_new_search_result_new.php` year·month(공시월)·opt_1=1·detail=0·select_new_balance=1·str=(페이지의 BankName 체크박스 value를 |로 이음), 응답은 cp949. PREPAY: 은행연합회 중도상환수수료 공시의 5대 은행 평균.
21. **조정대상지역 지정·해제** → `acquisition-tax/regions.js`의 `adj`·`asOf`·`src`(국토교통부 보도자료 "투기과열지구 및 조정대상지역"). 바뀌면 `acquisition-tax/test.js`의 "40곳" 기대값도 고친다. 취득세·양도세가 함께 쓴다. 청약 규제지역은 청약홈 규제지역정보로 `subscription/calc.js` SUB.regulated도 같이 고친다.
22. **취득세 감면·중과** → `acquisition-tax/calc.js` RULES: 생애최초(2028-12-31)·출산양육 500만 연장·개정, 청년(40세 미만) 생애최초 300만·주거용 오피스텔 포함(2026-12-29 국회 통과, 2027-01-01 취득분부터 — 공포문 확인 후 오피스텔 감면을 계산에 넣을지 결정), 법인·다주택 중과세율. **양도세** → `capital-gains/calc.js`: 소득세법 시행령 제155조(일시적 2주택)·제167조의10·11(중과 제외), 2027~28년 중과 완화 대상 주택을 정하는 시행령이 공포되면 RULES.heavyAdd에 반영, 장특공 개편·비사업용토지는 2028년 시행. **전월세 갱신 5%** → 주택임대차보호법 제7조② 시·도 조례 → `rent/calc.js` RENEW.
23. **연봉·시급·퇴직금 추가 요율** → `salary/calc.js` RATE.stab(고용안정·직능 요율)·RATE.sme(조특법 제30조 중소기업 취업자 감면, 2029-12-31 취업분까지. 권역별 지역을 정하는 시행령이 나오면 안내 추가)·RATE.nontaxCap(식대·자가운전 월 20만). `severance/calc.js` SEV.irp(소득세법 제129조①5의3, 70·60·50%). `hourly/calc.js` HOURLY.probation(수습 90%).
24. **육아휴직·실업급여·장려금 추가** → `parental-leave/calc.js` SHORT(근로시간 단축 100% 구간 250만·80% 구간 160만·하한 50만)·SPOUSE_LEAVE.cap(배우자 출산휴가 20일 상한, 매년 1월 고시). 2027년 배우자 출산휴가 상한은 1,722,400원 행정예고만 확인해 2026년 값 유지 → 확정 고시가 나오면 calc.js·index.html 문구 수정. 실업급여는 `unemployment/calc.js` RATES에 이직 연도별로 넣는다(2027년부터 상한 = 최저임금 × 8 × 1.374 × 60%). `eitc/calc.js` SCHEDULE·BIZ_RATES와 `eitc/index.html` 신청 방법 표의 날짜는 해마다 바꾼다.
25. **연말정산·청약 추가** → `year-end-tax/calc.js` R(카드 사용처별 공제율·추가 한도, 출산·혼인 공제 — 혼인세액공제는 2026-12-31 혼인신고분까지, 2027년분부터 신용카드·월세 등 개정 반영 필요, 주택청약 40%·400만, 의료비·교육비 한도)을 조특법 제87·92·126조의2, 소득세법 제51·59조의2·59조의4와 대조. `subscription/calc.js` SUB.income·assetCap(청약홈 특별공급 소득기준, 도시근로자 월평균소득 — 연도 갱신 확인)과 `subscription/test.js` 기대값.
26. **생성 페이지 다시 만들기(추가분)** — 해당 calc.js를 고쳤으면 아래를 실행한다. 생성 페이지는 손으로 고치지 않고, 각 스크립트는 sitemap.xml의 자기 구간(`<!-- 이름 -->`)만 바꾼다.
   - `loan/rates.js` → `node gen/loan.js` → `node loan/test.js`
   - `severance/calc.js`(해가 바뀌면 `gen/severance.js`의 END·연도 문구도) → `node gen/severance.js` → `node severance/test.js`
   - `year-end-tax/calc.js`·`salary/calc.js`·`salary/table.js` → `node gen/year-end-tax.js` → `node year-end-tax/test.js`
   - `eitc/calc.js`·`parental-leave/calc.js` → `node gen/benefit.js` → `node eitc/test.js`·`node parental-leave/test.js`
   - `capital-gains/calc.js` → `node gen/capital-gains.js` → `node capital-gains/test.js`
## 절차
- 바뀐 값만 고치고 `updated` 날짜를 오늘로 바꾼다. 확인 못 한 값은 추측하지 않는다.
- 로컬 확인: `node`로 amort.js·calc.js 테스트(원리금균등 3억 4% 30년 = 1,432,246원, 단독 1,500만원 = 889,000원), `node salary/test.js`·`severance/test.js`·`subscription/test.js`·`rent/test.js`, unemployment·parental-leave·acquisition-tax·capital-gains·brokerage·year-end-tax·hourly 의 test.js, `gen/test.js` 모두 통과, `node car/test.js`·`node loan/test.js`·`node eitc/test.js` 통과.
- `sitemap.xml` lastmod 갱신 → `git commit` → `git push`(GitHub Pages 자동 배포, gh 로그인 gjtjdwns6363-bot).
- **검색 정리(gen/*.js를 하나라도 돌렸으면 필수, 2026-12-06 애드센스 대비)**: 커밋 전 `node gen/search-trim.js` → 계산기 본 페이지 21쪽만 색인·사이트맵, 생성 페이지는 noindex. 애드센스 승인 후 되살릴지 사용자와 결정.
- **IndexNow 전송(매 업데이트 후 필수)**: 배포가 끝나면(`gh api repos/{owner}/{repo}/pages/builds/latest`의 status가 built, 또는 바뀐 페이지를 curl로 확인) `node gen/indexnow.js` 실행 → sitemap.xml에서 lastmod가 오늘인 URL만 네이버 서치어드바이저·api.indexnow.org로 보낸다. 특정 URL만: `node gen/indexnow.js /salary/ /loan/`. 전체(`--all`)는 대규모 개편 때만. 200·202면 정상(api.indexnow.org가 `403 SiteVerificationNotCompleted`면 키 확인 대기라 몇 분 뒤 다시 실행). 키 파일 `/e386846d4b6f939fd1b440af9728c599.txt`는 지우지 않는다.
- 새 페이지를 손으로 만들면 기존 계산기 index.html처럼 og 태그(og:image `/og.png` 포함)·네트워크 푸터·about 링크를 똑같이 넣고 sitemap.xml에 추가한다. 롱테일 페이지는 `gen/longtail.js`의 `OG`·`FOOTER`가 넣어 준다.
- 결과를 사용자에게 한국어로 짧게 보고(무엇이 바뀌었는지).

15. **청약 중도금**(모집공고문 통상 비율 10/60/30, 중도금대출 조건) → `down-payment/calc.js` DEFAULTS. 2026-09-29 추가
16. **전세대출**(정책 상품 금리·한도 예시, 주택도시기금·한국주택금융공사 안내) → `jeonse-loan/rates.js` JEONSE_PRODUCTS, `updated` 날짜 갱신. 2026-09-29 추가
17. **신혼희망타운 배점**(공공주택 특별법 시행규칙 별표 6의3, 국가법령정보센터) → `subscription/calc.js` hopeTown·`subscription/index.html` 배점표. 소득 % 구간·거주·통장 납입 구간이 바뀌었는지 개정 이력 확인, 소득 기준은 SUB.income(도시근로자)과 함께 갱신. 총자산 기준은 계산하지 않는다(통계청 소득3분위 순자산 연동). 2026-09-29 추가
18. **홈 「많이 찾는 계산기」 순위·조회수** — 2026-09-30부터 손으로 바꾸지 않는다. 매일 06:30 자동으로 `stats.json`이 갱신되고 common.js가 그 순서로 그린다(`STATS.md`). 정기 업데이트 때는 stats.json의 `updated`가 최근 날짜인지만 확인하고, 며칠 밀려 있으면 STATS.md 절차를 직접 한 번 돌린다.
19. **업데이트 노트** — 계산기 추가·기능 변경·기준 갱신이 있었으면 `updates.html` 목록 맨 위에 한 줄 추가하고, 홈 `index.html`의 「업데이트 노트」(최근 4건)도 같게 맞춘다. sitemap.xml의 updates.html·홈 lastmod 갱신.
20. **공통 스크립트** — 상단바·전체 메뉴·내 계산기·결과 링크·함께 쓰면 좋은 계산기는 `/common.js` 하나가 만든다. 계산기를 새로 추가하면 `common.js`의 `C`(주소·아이콘·이름·분류·설명·검색어 — 아이콘은 C·X 전체에서 겹치지 않게, 홈·서랍·상단바·함께 쓰면 좋은 계산기가 모두 여기서 가져간다)와 `REL`(관련 3개)에 넣고, 새 페이지 head에 `<script src="/common.js" defer></script>`, 계산 함수 끝(결과 카드 show 뒤)에 `window.HN&&HN.done(#res);` 한 줄을 넣는다. 결과 링크는 입력 요소 id(라디오는 name) 기준이라 id를 바꾸면 예전 링크가 안 채워진다.
