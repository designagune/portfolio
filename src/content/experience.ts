import type { Locale } from '../i18n';

type Localized<T = string> = Record<Locale, T>;
type Period = readonly [start: string, end: string];

export interface Contribution {
  title: Localized;
  points: Localized<readonly string[]>;
}

export interface Project {
  id: string;
  title: Localized;
  period?: Period | readonly [date: string];
  summary: Localized;
  highlights: Localized<readonly string[]>;
  details: readonly Contribution[];
  stack: readonly string[];
}

interface Company {
  id: string;
  name: string;
  englishName: string;
  role: string;
  period: Period;
  duration: Localized;
  summary: Localized<readonly string[]>;
  projects?: readonly Project[];
  details?: readonly Contribution[];
  stack?: readonly string[];
}

export const experience: readonly Company[] = [
  {
    id: 'wemade-chuanqi-ip',
    name: '㈜전기아이피',
    englishName: 'Wemade ChuanQi IP',
    role: 'Frontend Developer',
    period: ['2022-05', '2026-04'],
    duration: { ko: '3년 11개월', ja: '3年11か月' },
    summary: {
      ko: [
        '국내외 MMORPG 공식 홈페이지, 글로벌 브랜드 포털, P2E 웹서비스와 게임 프로모션 페이지를 구축하고 라이브 서비스를 운영했습니다.',
        'React 도입을 제안했고, 단독 담당 프로젝트에서는 개발 환경 구축부터 서비스 구조 설계, 기능 개발, 유지보수까지 맡았습니다.',
      ],
      ja: [
        '国内外のMMORPG公式サイト、グローバルブランドポータル、P2E Webサービス、ゲームのプロモーションページを構築し、運用を担当しました。',
        'Reactの導入を提案し、単独で担当したプロジェクトでは、開発環境の構築からサービス構造の設計、機能開発、保守まで担当しました。',
      ],
    },
    projects: [
      {
        id: 'mir2m-grandmaster',
        title: { ko: 'MIR2M : THE GRANDMASTER', ja: 'MIR2M : THE GRANDMASTER' },
        period: ['2023-12', '2024-09'],
        summary: {
          ko: '글로벌 MMORPG의 티징·사전예약·공식 홈페이지 개발 및 운영',
          ja: 'グローバルMMORPGのティザー・事前登録・公式サイトの開発と運用',
        },
        highlights: {
          ko: ['팀에 TypeScript 도입을 제안해 React 프로젝트에 적용하고, 이후 이벤트 페이지까지 적용 범위를 넓혔습니다.', 'API 응답의 당첨 결과에 맞춰 룰렛 애니메이션이 동작하도록 구현했습니다.'],
          ja: ['チームにTypeScriptの導入を提案し、Reactプロジェクトへの適用後、イベントページにも展開しました。', 'APIから返る当選結果に合わせてルーレットのアニメーションが動作するよう実装しました。'],
        },
        details: [
          {
            title: { ko: '개발 환경과 공통 구조', ja: '開発環境と共通構成' },
            points: { ko: ['티징·사전예약·공식 홈페이지를 Monorepo에서 관리하고 세 서비스가 공통 모듈과 라이브러리를 공유하도록 구성했습니다.'], ja: ['ティザー・事前登録・公式サイトをモノレポで管理し、共通モジュールとライブラリを共有する構成にしました。'] },
          },
          {
            title: { ko: '사전예약과 글로벌 콘텐츠', ja: '事前登録とグローバル向けコンテンツ' },
            points: {
              ko: ['사전예약과 이메일 구독을 구현하고, 제한된 일정 안에 유관부서와 협업해 룰렛 이벤트를 오픈했습니다.', '게임 콘텐츠 소개 화면과 공통 UI를 개발하고 i18n으로 다국어 콘텐츠를 관리했습니다.'],
              ja: ['事前登録とメール購読を実装し、限られたスケジュールの中で関係部署と連携してルーレットイベントを公開しました。', 'ゲーム紹介画面と共通UIを開発し、i18nで多言語コンテンツを管理しました。'],
            },
          },
        ],
        stack: ['React', 'TypeScript', 'Monorepo', 'styled-components', 'i18n', 'Swiper'],
      },
      {
        id: 'mir2m-global-portal',
        title: { ko: 'MIR2M Global Portal', ja: 'MIR2M Global Portal' },
        period: ['2023-06', '2024-09'],
        summary: {
          ko: 'MIR2M 게임 라인업, IP, 블록체인 생태계를 소개하는 글로벌 브랜드 포털',
          ja: 'MIR2Mのゲームラインアップ、IP、ブロックチェーンのエコシステムを紹介するブランドポータル',
        },
        highlights: {
          ko: ['약 한 달 반 동안 프론트엔드 개발 환경 구축부터 포털 기능 구현까지 단독으로 진행했습니다.'],
          ja: ['約1か月半で、フロントエンドの開発環境構築からポータル機能の実装までを単独で担当しました。'],
        },
        details: [
          {
            title: { ko: '콘텐츠 구성과 운영', ja: 'コンテンツ構成と運用' },
            points: {
              ko: ['게임 라인업, IP 소개, CQB Structure, Newsletter를 개발하고 개별 게임과 관련 서비스로 이어지는 Family Site를 구현했습니다.', '다국어 콘텐츠와 공통 UI를 구성하고, 신규 게임 출시에 맞춰 콘텐츠를 확장했습니다.'],
              ja: ['ゲームラインアップ、IP紹介、CQB Structure、Newsletterを開発し、各ゲームや関連サービスへの導線となるFamily Siteを実装しました。', '多言語コンテンツと共通UIを整え、新作ゲームのリリースに合わせてコンテンツを拡充しました。'],
            },
          },
        ],
        stack: ['React', 'styled-components', 'i18n'],
      },
      {
        id: 'mir2m-dragonkin',
        title: { ko: 'MIR2M : THE DRAGONKIN', ja: 'MIR2M : THE DRAGONKIN' },
        period: ['2023-04', '2024-08'],
        summary: {
          ko: '글로벌 MMORPG의 티징·사전예약·공식 홈페이지 개발 및 운영',
          ja: 'グローバルMMORPGのティザー・事前登録・公式サイトの開発と運用',
        },
        highlights: {
          ko: ['기존 JavaScript 개발 환경에 React 도입을 제안하고 프론트엔드 기반을 구축했습니다.', '디자인팀과 원본 영상·흑백 마스크로 리소스를 구성하고 Canvas에서 투명 배경 영상을 구현했습니다.'],
          ja: ['既存のJavaScript開発環境にReactの導入を提案し、フロントエンドの基盤を構築しました。', 'デザインチームと元映像と白黒マスクを組み合わせた素材を用意し、Canvasで背景が透過する映像を実装しました。'],
        },
        details: [
          {
            title: { ko: '투명 배경 영상 처리', ja: '背景透過映像の処理' },
            points: {
              ko: ['일반적인 동영상 재생 방식으로 구현하기 어려운 투명 배경 연출을 검토했습니다. Canvas에서 매 프레임의 마스크 밝기를 알파값으로 변환해, 영상이 페이지 배경과 UI 위에 자연스럽게 겹치도록 했습니다.'],
              ja: ['通常の動画再生では難しい背景透過の方法を検討しました。Canvasでフレームごとのマスクの明度をアルファ値に変換し、ページの背景やUIに自然に重ねられるようにしました。'],
            },
          },
          {
            title: { ko: '공통 구조와 API 요청 제어', ja: '共通構成とAPIリクエスト制御' },
            points: {
              ko: ['티징·사전예약·공식 홈페이지를 Monorepo로 통합하고 다국어 리소스, 게임·P2E 코인 소개 UI, 공통 모듈과 라이브러리를 재사용하도록 설계했습니다.', '사전예약과 게시판 기능을 구현하고 입력에 디바운싱을 적용해 불필요한 API 요청을 제어했습니다.'],
              ja: ['ティザー・事前登録・公式サイトをモノレポにまとめ、多言語リソース、ゲームやP2Eコイン紹介のUI、共通モジュールとライブラリを再利用できるよう設計しました。', '事前登録と掲示板機能を実装し、入力にデバウンスを適用して不要なAPIリクエストを抑制しました。'],
            },
          },
        ],
        stack: ['React', 'JavaScript', 'Canvas API', 'Monorepo', 'styled-components', 'i18n'],
      },
      {
        id: 'cqb-world',
        title: { ko: 'CQB World', ja: 'CQB World' },
        period: ['2022-07', '2024-09'],
        summary: {
          ko: '게임과 블록체인 생태계를 연결하는 P2E 기반 글로벌 웹서비스',
          ja: 'ゲームとブロックチェーンのエコシステムをつなぐグローバルP2E Webサービス',
        },
        highlights: {
          ko: ['SSE로 받은 이벤트 정보와 종료 알림을 실시간으로 반영했습니다.', 'Vuex로 서비스 상태를 관리하고 MVVM 패턴으로 화면과 비즈니스 로직을 분리했습니다.'],
          ja: ['SSEで受信したイベント情報と終了通知を画面にリアルタイムで反映しました。', 'Vuexでサービスの状態を管理し、MVVMで画面とビジネスロジックを分離しました。'],
        },
        details: [
          {
            title: { ko: 'P2E 서비스와 공통 UI', ja: 'P2Eサービスと共通UI' },
            points: {
              ko: ['게임 아이템 거래 기능, CQB 시세·가치 조회 화면, 이벤트 참여와 보상 기능을 개발했습니다.', 'Atomic Design 기반으로 UI 컴포넌트를 구성하고 i18n으로 다국어를 지원했습니다.'],
              ja: ['ゲームアイテムの取引、CQBの相場・価値の照会、イベント参加と報酬に関する機能を開発しました。', 'Atomic Designに基づいてUIコンポーネントを構成し、i18nで多言語に対応しました。'],
            },
          },
        ],
        stack: ['Vue', 'Vuex', 'SCSS', 'i18n', 'SSE'],
      },
      {
        id: 'mir2m-warrior',
        title: { ko: 'MIR2M : THE WARRIOR', ja: 'MIR2M : THE WARRIOR' },
        period: ['2022-06', '2024-07'],
        summary: {
          ko: '글로벌 MMORPG의 사전예약 페이지와 공식 홈페이지 개발 및 운영',
          ja: 'グローバルMMORPGの事前登録ページと公式サイトの開発・運用',
        },
        highlights: {
          ko: ['Vanilla JavaScript와 jQuery로 공식 홈페이지를 개발하고, 외부 라이브러리 없이 자체 다국어 처리를 구현했습니다.'],
          ja: ['Vanilla JavaScriptとjQueryで公式サイトを開発し、外部ライブラリを使わずに多言語処理を実装しました。'],
        },
        details: [
          {
            title: { ko: '사전예약과 라이브 운영', ja: '事前登録と運用' },
            points: { ko: ['사전예약 기능과 게임 소개 콘텐츠를 개발하고 운영에 맞춰 콘텐츠를 업데이트했습니다.'], ja: ['事前登録機能とゲーム紹介コンテンツを開発し、運用に合わせて内容を更新しました。'] },
          },
        ],
        stack: ['JavaScript', 'jQuery', 'CSS3'],
      },
      {
        id: 'mir2-one-stop',
        title: { ko: 'MIR2 ONE STOP 리뉴얼', ja: 'MIR2 ONE STOP リニューアル' },
        summary: {
          ko: 'Classic ASP 기반 통합 계정 관리 서비스를 Vue로 전환하는 리뉴얼',
          ja: 'Classic ASPベースの統合アカウント管理サービスをVueに移行するリニューアル',
        },
        highlights: {
          ko: ['3인 개발팀에서 약 17개 화면과 공통 UI를 담당했습니다.', '계정 보안과 결제 관련 화면을 재구성하고 기존 서비스 기능을 API와 연결했습니다.'],
          ja: ['3人の開発チームで約17画面と共通UIを担当しました。', 'アカウントのセキュリティや決済に関する画面を再構成し、既存の機能をAPIに接続しました。'],
        },
        details: [
          {
            title: { ko: '공통 UI와 레거시 전환', ja: '共通UIとレガシー画面の移行' },
            points: { ko: ['메인 페이지, 공통 GNB와 Footer를 개발하고 서비스에서 재사용할 UI 컴포넌트를 구축했습니다.'], ja: ['メインページ、共通ナビゲーションとフッターを開発し、サービス内で再利用できるUIコンポーネントを整備しました。'] },
          },
          {
            title: { ko: '결제와 계정 관리', ja: '決済とアカウント管理' },
            points: {
              ko: ['미르환 충전·선물·보유 현황과 결제수단 선택, 결제 성공·실패 화면을 구현했습니다.', 'OTP 가입·해지, 미르환 보안설정·해지, 휴면계정 잠금 해제, 계정 정보 조회 화면을 개발했습니다.', '미르의 축복 서비스 신청과 이용내역 조회, 결제수단 선택 및 신청 결과 화면을 개발했습니다.'],
              ja: ['ゲーム内通貨のチャージ・贈与・保有状況と、決済方法の選択、決済成功・失敗の画面を実装しました。', 'OTPの登録・解除、ゲーム内通貨のセキュリティ設定・解除、休眠アカウントのロック解除、アカウント情報の照会画面を開発しました。', '追加サービス「ミルの祝福」の申し込みと利用履歴の照会、決済方法の選択、申し込み結果の画面を開発しました。'],
            },
          },
        ],
        stack: ['Vue', 'Vuex', 'JavaScript'],
      },
      {
        id: 'mir2-mir3',
        title: { ko: '미르의 전설 2 · 미르의 전설 3', ja: 'ミルの伝説2・ミルの伝説3' },
        period: ['2022', '2026'],
        summary: {
          ko: '국내 PC MMORPG 공식 홈페이지와 라이브 서비스 개발·운영',
          ja: '韓国のPC向けMMORPG公式サイトとライブサービスの開発・運用',
        },
        highlights: {
          ko: ['게임 업데이트와 프로모션에 맞춰 이벤트 페이지 20건 이상을 개발했습니다.', '이벤트 페이지의 상태관리 방식을 Zustand로 전환하고, 일부 프로젝트에 TanStack Query를 적용했습니다.'],
          ja: ['ゲームのアップデートやプロモーションに合わせて、20件以上のイベントページを開発しました。', 'イベントページの状態管理をZustandに移行し、一部のプロジェクトにTanStack Queryを適用しました。'],
        },
        details: [
          {
            title: { ko: '공식 서비스와 이벤트 운영', ja: '公式サービスとイベントの運用' },
            points: {
              ko: ['공식 홈페이지 기능과 고객센터 관련 기능, HTML 이메일을 개발하고 게임 업데이트와 운영 정책 변경에 대응했습니다.', '이벤트 참여·보상·인터랙션을 구현하고 UI와 API를 연동했으며, 라이브 환경의 기획 변경과 운영 이슈에 대응했습니다.'],
              ja: ['公式サイトとカスタマーサポート関連の機能、HTMLメールを開発し、ゲーム更新や運用方針の変更に対応しました。', 'イベント参加、報酬、インタラクションを実装してUIとAPIを連携させ、本番運用中の仕様変更や問題に対応しました。'],
            },
          },
          {
            title: { ko: '상태 관리와 웹폰트 최적화', ja: '状態管理とWebフォントの最適化' },
            points: {
              ko: ['Recoil의 유지보수 지속 가능성을 고려해 Zustand로 전환하고 신규 이벤트 페이지에 TypeScript를 적용했습니다. 일부 프로젝트에서는 TanStack Query로 서버 데이터와 클라이언트 상태를 분리했습니다.', '미사용 문자 영역을 서브셋에서 제거하고 WOFF2를 적용했습니다. CSS unicode-range로 필요한 문자 범위의 폰트만 내려받도록 구성했습니다.'],
              ja: ['Recoilの継続保守を考慮してZustandに移行し、新規イベントページにTypeScriptを導入しました。一部ではTanStack Queryを使い、サーバーデータとクライアント状態を分離しました。', '未使用の文字範囲を除いたサブセットをWOFF2にし、CSSのunicode-rangeで必要な文字範囲のフォントだけを取得する構成にしました。'],
            },
          },
        ],
        stack: ['React', 'Vue', 'TypeScript', 'JavaScript', 'Zustand', 'TanStack Query', 'SCSS'],
      },
    ],
  },
  {
    id: 'orangecode',
    name: '오렌지코드',
    englishName: 'OrangeCode',
    role: 'Web Publisher',
    period: ['2020-07', '2020-09'],
    duration: { ko: '2개월', ja: '2か月' },
    summary: {
      ko: ['웹 에이전시의 전담 퍼블리싱 인력으로 WordPress 기반 기업 홈페이지를 구축하고, 프로젝트별 UI와 인터랙션을 구현했습니다.'],
      ja: ['Web制作会社でコーディングを専任し、WordPressベースの企業サイトを構築しました。案件ごとのUIとインタラクションを実装しました。'],
    },
    details: [{
      title: { ko: 'JavaScript 기반 사용자 경험 개선', ja: 'JavaScriptによるユーザー体験の改善' },
      points: {
        ko: ['사용자 입력에 반응하는 동적 UI와 WordPress 커스텀 기능을 개발했습니다. 일부 기능은 서버 응답을 기다리는 동안 UI를 먼저 갱신하는 낙관적 업데이트를 적용했습니다.'],
        ja: ['ユーザー入力に反応する動的なUIとWordPressのカスタム機能を開発しました。一部機能では、サーバー応答を待つ間にUIを先に更新する楽観的更新を採用しました。'],
      },
    }],
    stack: ['WordPress', 'HTML', 'CSS', 'JavaScript'],
  },
];
