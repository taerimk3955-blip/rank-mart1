# RANK MART — 이번 주 점장 브리핑
실제 GenRank.com AI 브랜드 순위로 매장을 기획하고 7일 동안 운영하는 픽셀 백화점 경영 시뮬레이션. 
매장 MD와 유통·디자인을 공부하는 예비 점장이 새 주에 브랜드 변화를 확인하고 예산에 맞는 가상 입점 전략을 실험합니다.

- 공개 게임: https://taerimk3955-blip.github.io/rank-mart1/
- 실제 서버 응답 (인증 키 미노출): https://rank-mart-pixel.netlify.app/api/market
- 공식 API 문서: https://www.genrank.com/data/api
- **출처: GenRank.com**. 한국어 전국 주간 에디션. 2026-12-20 측정 주의 실제 API 응답(수집 2026-12-22T14:01:43.355Z)을 `data/verified-week.json`에 보관했습니다. 첫 HTML과 정적 연구 페이지는 해당 날짜의 기록으로 명시합니다. API가 성공하면 브라우저의 실시간 응답으로 갱신되며, 실패하면 14일 이내의 저장된 실제 응답임을 표시합니다. 유효한 실제 자료가 없으면 브리핑 분석은 표시하지 않고, 가상 게임 모드를 별도로 제공합니다.
- 자료실: https://taerimk3955-blip.github.io/rank-mart1/research/

## GenRank API 연동 및 증거
공개 저장소의 `worker/market.mjs`와 `netlify/functions/market.mts`는 실제 운영 중인 서버의 인증 키 없는 API 연동 코드입니다. 게임에 내장된 키는 없습니다.
브라우저는 기존 동일한 공개 서버의 `GET /api/market`을 호출합니다. 서버가 다음 **GenRank.com API v2** 경로에 비밀 환경 변수 `GENRANK_API_KEY`로 인증하여 읽습니다.

```
GET https://www.genrank.com/api/v2/runs?language=ko&scope=national&weeks=4
GET https://www.genrank.com/api/v2/categories/{key}/rankings?language=ko&week={week_start}&limit=5
```

실제 호출 카테고리: `products-beauty-fragrance`, `places-cafes`, `products-fashion`, `products-office`, `products-home`, `products-beauty-makeup`.
정상 응답의 각 행에 실제 현재 순위, 이전 순위, 점수, 측정 주, 방법론을 보존합니다. 점수는 같은 카테고리·에디션 안에서만 비교합니다. 카드와 데이터 열에서 해당 측정 주의 원본 카테고리 및 확인된 브랜드 페이지를 직접 열 수 있습니다.

### 데이터 활용 방식
- 주간 발견: 수집된 상위 5개씩의 이전 순위와 이번 순위를 비교해 상승 폭을 계산합니다. 예를 들어 2026-12-20 에디션 사무 및 학용품에서 미도리 MD 노트는 8위에서 4위로 상승했습니다. 이 예시는 수집된 30개 행 범위의 최대 상승이며 전체 GenRank 브랜드의 최대 상승을 뜻하지 않습니다. [측정 주 원본](https://www.genrank.com/ko-kr/w/2026-52/c/products-office).
- 게임 수요는 기준 100에 상위 5개 중 이전 순위가 있는 행의 평균 순위 변화(각 변화 ±10 제한) ×5 및 해당 상위 5개 점수 합계 중 선두 비중에 따른 소규모 보정을 더해 65–150으로 제한합니다. 이 지표는 공식 GenRank 통계 및 실제 판매량이 아닌 **게임용 수요**입니다.
- 추천 입점안: 선택한 분야와 게임 예산·잔액, 기존 입점 여부, 초기 재고, 가상 상품의 원가·판매가를 반영하여 첫 재고 기준 예상 상품마진/입점비가 높은 가상 브랜드를 제시합니다. 실제 상거래 추천이나 예측이 아닙니다. 입점 계약으로 바로 연결됩니다.
- 사용자는 실제 데이터와 가상 경영 수치를 구분할 수 있으며, 인테리어 구성·고객·매출·엔딩은 게임 규칙입니다.
- 서버는 확정된 주간 에디션을 조회하며 6시간 캐시를 사용합니다. 브라우저는 앱 시작·매시간·다시 활성화할 때 새 응답을 확인하고 저장합니다. 영업 중에는 그날의 스냅샷을 유지합니다. 부분/빈 응답, 지연, 시간 초과, 인증·호출 한도·연결 오류를 표시합니다.

## 실행 및 검증
Node.js 20 이상, Python 3.10 이상.
```sh
npm test
python -m http.server 8000
```
http://localhost:8000 에서 정적 보관본과 게임을 확인합니다. 실제 로컬 API를 켜려면 Netlify CLI를 설치한 뒤 `npx netlify-cli dev`를 실행합니다. 공식 사이트에서 발급받은 `GENRANK_API_KEY`를 환경 변수로 설정하세요. 인증 키는 브라우저·공개 저장소·README에 절대 넣지 않습니다. Netlify에서 배포하는 경우 `netlify.toml`의 Functions 구성을 사용하며 Functions 범위의 secret으로 설정합니다. 기존 공개 사이트는 GitHub Pages를 이용하며 동일한 운영 서버를 호출합니다.

## 검색과 접근성
첫 HTML에 실제 API 보관본의 날짜·분석 근거가 들어 있습니다. 자료실은 6개 분야와 각 상위 브랜드 30개의 고유 주소를 갖는 37개 날짜별 자료 페이지입니다. 각 페이지에 고유 제목, 설명, 공유 이미지, canonical URL, 원본 링크를 제공합니다. sitemap.xml에 목록을 포함하며 검색 차단 지시를 두지 않습니다. 자료실은 날짜가 고정된 기록이며 신규 측정은 게임 내 최신 API 응답에서 읽습니다.

## 게임
원래의 발령 이야기(선택해서 열기), 도트 백화점 내외부, 고객 이동, 인테리어, 입점·재고·가격·영업 이벤트, 운영 결과, 7개 엔딩 및 저장을 유지합니다. 모바일에는 가로 스크롤 메뉴, 큰 터치 영역, 화면 폭에 맞춘 실제 데이터 표를 적용합니다.
