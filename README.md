# WRB-WON-AI · 우리은행 우리WON뱅킹 AI Agent 컨설팅 프로토타입

우리은행 뉴WON뱅킹 메인화면 AI Agent 도입 컨설팅을 위한 **전략·12종 시나리오 명세 산출물(`docs/`)** 및 **Samsung Galaxy S26 (`360 × 780 CSS px` · 19.5:9) 기준 인터랙티브 데모 스튜디오(`src/`)**입니다.

## 🌐 Live Demo (GitHub Pages)
- **라이브 프로토타입 바로가기**: https://donggan0217.github.io/wrb-won-ai/

## 📚 컨설팅 문서 (`docs/`)
- [`docs/01_UX_STRATEGY_AND_EVALUATION.md`](./docs/01_UX_STRATEGY_AND_EVALUATION.md): 초기 가설 유용성 평가, Gemini형 앰비언트 바 & 인라인 에이전트 아키텍처, 우선순위 랭킹 수식 및 금융보안 4대 가드레일
- [`docs/02_SCENARIO_CATALOG_12.md`](./docs/02_SCENARIO_CATALOG_12.md): 4대 도메인 12종 세부 시나리오 명세서

## 🛠️ 로컬 재구동 방법
```bash
npm install
npm run dev    # http://localhost:5179
npm run build  # dist/ 정적 번들 생성
```
