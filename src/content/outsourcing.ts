import type { Project } from './experience';

export const outsourcing: readonly Project[] = [
  {
    id: 'if-group',
    title: { ko: '이프그룹 기업 홈페이지 구축', ja: 'イフグループ 企業サイト構築' },
    period: ['2024-09'],
    summary: {
      ko: '13개 이상의 페이지로 구성된 기업 홈페이지 구축',
      ja: '13ページ以上で構成される企業サイトの構築',
    },
    highlights: {
      ko: ['프론트엔드 개발 전반을 맡고, Firebase 데이터 연동과 배포까지 진행했습니다.'],
      ja: ['フロントエンド開発全般を担当し、Firebaseとのデータ連携からデプロイまで行いました。'],
    },
    details: [{
      title: { ko: '반응형 UI와 인터랙션', ja: 'レスポンシブUIとインタラクション' },
      points: {
        ko: ['Vanilla JavaScript와 SCSS로 PC와 모바일에 대응하는 UI와 화면 인터랙션을 구현했습니다.'],
        ja: ['Vanilla JavaScriptとSCSSでPC・モバイルに対応するUIとインタラクションを実装しました。'],
      },
    }],
    stack: ['Vanilla JavaScript', 'HTML5', 'SCSS', 'Firebase'],
  },
  {
    id: 'fps-update-promotion',
    title: {
      ko: '국내 대형 게임사 FPS 업데이트 프로모션 페이지',
      ja: '韓国の大手ゲーム会社のFPSアップデート特設ページ',
    },
    period: ['2022-10'],
    summary: {
      ko: '게임 업데이트 콘텐츠를 소개하는 반응형 프로모션 페이지',
      ja: 'ゲームのアップデート内容を紹介するレスポンシブな特設ページ',
    },
    highlights: {
      ko: ['총알이 날아오는 애니메이션, 마우스 움직임에 반응하는 효과, CSS 기반 3D 플립을 구현했습니다.'],
      ja: ['弾丸が飛んでくるアニメーション、マウスの動きに反応する演出、CSSでの3Dフリップを実装しました。'],
    },
    details: [{
      title: { ko: '입체 연출과 기기 대응', ja: '立体演出とデバイス対応' },
      points: {
        ko: ['CSS perspective와 transform으로 입체 회전과 상태별 효과를 구성했습니다.', '업데이트 콘텐츠 안내 팝업을 개발하고 여러 기기에서 볼 수 있도록 대응했습니다.'],
        ja: ['CSSのperspectiveとtransformで立体回転や状態に応じた効果を実装しました。', 'アップデート内容を案内するポップアップを開発し、複数のデバイスに対応しました。'],
      },
    }],
    stack: ['JavaScript', 'HTML5', 'CSS3'],
  },
  {
    id: 'watchtek',
    title: { ko: 'Watchtek 기업 홈페이지 구축', ja: 'Watchtek 企業サイト構築' },
    period: ['2020-10', '2021-01'],
    summary: {
      ko: '30개 이상의 페이지로 구성된 기업 홈페이지 구축',
      ja: '30ページ以上で構成される企業サイトの構築',
    },
    highlights: {
      ko: ['프론트엔드 개발자 2명이 작업을 나눴으며, 전체 화면의 약 40%에 해당하는 마크업과 스타일을 담당했습니다.'],
      ja: ['フロントエンド開発者2名で作業を分担し、全画面の約40％にあたるマークアップとスタイルを担当しました。'],
    },
    details: [{
      title: { ko: '공통 UI와 로고 플로우', ja: '共通UIとロゴのアニメーション' },
      points: {
        ko: ['HTML5와 SCSS로 반응형 UI를 만들고 Vanilla JavaScript로 인터랙션을 구현했습니다. 공통 UI는 다른 개발자와 함께 작업했습니다.', '협력사 로고가 연속으로 흐르고 마우스를 올리면 멈추도록 구현했습니다.'],
        ja: ['HTML5とSCSSでレスポンシブUIを構築し、Vanilla JavaScriptでインタラクションを実装しました。共通UIはもう1人の開発者と協力して制作しました。', 'パートナー企業のロゴが連続して流れ、ホバーすると一時停止する動作を実装しました。'],
      },
    }],
    stack: ['Vanilla JavaScript', 'HTML5', 'SCSS'],
  },
];
