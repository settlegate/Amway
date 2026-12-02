import { useState } from 'react'
import PageLayout from '../components/PageLayout'
import ExternalLink from "../components/ExternalLink"
import EventCalendar from '../components/EventCalendar'
import CardCarousel from '../components/CardCarousel'
import { trackContentView } from '../lib/analytics'

export default function Home() {
  // AI 챗봇 히어로 입력 — 나중에 다시 활용할 예정으로 비활성
  // const navigate = useNavigate()
  // const [heroInput, setHeroInput] = useState('')
  // const [heroLoading, setHeroLoading] = useState(false)
  //
  // const handleHeroSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault()
  //   if (!heroInput.trim()) return
  //   setHeroLoading(true)
  //   setTimeout(() => {
  //     setHeroLoading(false)
  //     navigate('/chat', { state: { initialQuestion: heroInput } })
  //   }, 800)
  // }

  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null)
  const openHighlight = (src: string, id: string, name: string) => {
    trackContentView('highlight', id, name)
    setLightboxSrc(src)
  }
  const kstMonth = new Date(
    new Date().toLocaleString('sv-SE', { timeZone: 'Asia/Seoul' })
  ).getMonth() + 1

  return (
    <PageLayout>
                    <section id='values' className='landing-section'>
            <div className='container'>
              <div className='landing-section-header'>
                <h2>놓칠 수 없는 프로모션</h2>
              </div>
              <CardCarousel>
                <article className='promotion-card'>
                  <div className='promotion-visual'>
                    <img src='/promo-echinacea.jpg' alt='이뮤니티 에키네시아 면역 케어 프로모션' />
                  </div>
                  <div className='promotion-content'>
                    <h3>[영양건강] 이뮤니티 에키네시아 면역 케어 프로모션</h3>
                    <p>꼭 챙겨야 할 면역 상비템, 뉴트리라이트 이뮤니티 에키네시아로 겨울철 면역 케어를 준비하세요.</p>
                    <ExternalLink href='https://www.amway.co.kr/notifications/promotion/detail?notificationCode=00500301&amp;noticeType=PROMOTION' className='btn btn-primary' ariaLabel='프로모션 자세히 보기' track={{ contentType: 'promotion', contentId: 'promo-echinacea', contentName: '이뮤니티 에키네시아 면역 케어 프로모션' }}>자세히 보기</ExternalLink>
                  </div>
                </article>
                <article className='promotion-card'>
                  <div className='promotion-visual'>
                    <img src='/promo-amway-queen.jpg' alt='암웨이 퀸 홀리데이 쿠킹 프로모션' />
                  </div>
                  <div className='promotion-content'>
                    <h3>[쿠킹] 암웨이 퀸 홀리데이 쿠킹 프로모션</h3>
                    <p>논스틱 팬과 조리도구까지, 연말 풍성한 식탁을 완성할 암웨이 퀸 홀리데이 쿠킹 프로모션입니다.</p>
                    <ExternalLink href='https://www.amway.co.kr/notifications/promotion/detail?notificationCode=00501301&amp;noticeType=PROMOTION' className='btn btn-primary' ariaLabel='프로모션 자세히 보기' track={{ contentType: 'promotion', contentId: 'promo-amway-queen', contentName: '암웨이 퀸 홀리데이 쿠킹 프로모션' }}>자세히 보기</ExternalLink>
                  </div>
                </article>
                <article className='promotion-card'>
                  <div className='promotion-visual'>
                    <img src='/promo-optimist.jpg' alt='옵티미스트 안심촉촉 프로모션' />
                  </div>
                  <div className='promotion-content'>
                    <h3>[홈리빙] 옵티미스트 안심촉촉 프로모션</h3>
                    <p>안심은 깊게, 촉촉함은 길게, 세균 걱정 없는 안심 가습, 옵티미스트로 다가오는 건조한 겨울을 준비하세요.</p>
                    <ExternalLink href='https://www.amway.co.kr/notifications/promotion/detail?notificationCode=00496303&amp;noticeType=PROMOTION&amp;searchPromotionStatus=progress&amp;page=1' className='btn btn-primary' ariaLabel='프로모션 자세히 보기' track={{ contentType: 'promotion', contentId: 'promo-optimist', contentName: '옵티미스트 안심촉촉 프로모션' }}>자세히 보기</ExternalLink>
                  </div>
                </article>
                <article className='promotion-card'>
                  <div className='promotion-visual'>
                    <img src='/promo-satinique.png' alt='새티니크 클린 스캘프 프로모션' />
                  </div>
                  <div className='promotion-content'>
                    <h3>[퍼스널 케어] 새티니크 클린 스캘프 프로모션</h3>
                    <p>식물 기반 과학으로 완성한 새티니크 스캘프 뉴트리션과 인텐시브 리페어 라인을 특별한 혜택으로 만나보세요.</p>
                    <ExternalLink href='https://www.amway.co.kr/notifications/promotion/detail?notificationCode=00496304&amp;noticeType=PROMOTION&amp;searchPromotionStatus=progress&amp;page=1' className='btn btn-primary' ariaLabel='프로모션 자세히 보기' track={{ contentType: 'promotion', contentId: 'promo-satinique', contentName: '새티니크 클린 스캘프 프로모션' }}>자세히 보기</ExternalLink>
                  </div>
                </article>
                <article className='promotion-card'>
                  <div className='promotion-visual'>
                    <img src='/promo-atmosphere.jpg' alt='환승에어 필터 패키지 프로모션' />
                  </div>
                  <div className='promotion-content'>
                    <h3>[홈리빙] 환승에어 필터 패키지 프로모션</h3>
                    <p>오래된 공기와 이별할 시간, 엣모스피어·스카이·블루 공기청정기 필터 패키지를 특별 프로모션가로 만나보세요.</p>
                    <ExternalLink href='https://www.amway.co.kr/notifications/promotion/detail?notificationCode=00496301&amp;noticeType=PROMOTION&amp;searchPromotionStatus=progress&amp;page=1' className='btn btn-primary' ariaLabel='프로모션 자세히 보기' track={{ contentType: 'promotion', contentId: 'promo-atmosphere-filter', contentName: '환승에어 필터 패키지 프로모션' }}>자세히 보기</ExternalLink>
                  </div>
                </article>
              </CardCarousel>
            </div>
          </section>


                    <section id="process" className="landing-section process">
            <div className="container">
              <div className="landing-section-header">
                <h2>{kstMonth}월의 주요일정</h2>
              </div>
              <EventCalendar />
            </div>
          </section>


          <section id="highlights" className="landing-section">
            <div className="container">
              <div className="landing-section-header">
                <h2>지난달 주희 하이라이트</h2>
              </div>
              <CardCarousel>
                <article className='promotion-card'>
                  <button
                    type='button'
                    className='promotion-visual highlight-visual'
                    onClick={() => openHighlight('/highlight-ginkgo-wonju.jpg', 'highlight-ginkgo-wonju', '1371년 장수 은행나무와의 조우')}
                    aria-label='사진 크게 보기'
                  >
                    <img src='/highlight-ginkgo-wonju.jpg' alt='원주 반계리 천 살 넘은 은행나무' />
                  </button>
                  <div className='promotion-content'>
                    <h3>1371년 장수 은행나무와의 조우</h3>
                    <p>원주에 계신 소비자를 뵈러 갔다가 천 살 넘은 초고령 할배 은행나무도 보고 왔어요. 소비자께서 꼭 보여주고 싶다며 직접 운전해 데려가 줬는데요. 샛노란 은행잎 수만개가 바람에 일렁이던 장면이 아직도 생생해요. 암웨이 하면 좋은 점 중 하나, 지방에 계신 소비자 만나러 가면 그 지역 관광과 로컬인들만 아는 찐 맛집 투어가 가능합니다.</p>
                  </div>
                </article>
                <article className='promotion-card'>
                  <button
                    type='button'
                    className='promotion-visual highlight-visual'
                    onClick={() => openHighlight('/highlight-flea-market.jpg', 'highlight-flea-market', '연합 홈미팅')}
                    aria-label='사진 크게 보기'
                  >
                    <img src='/highlight-flea-market.jpg' alt='플리마켓 컨셉 연합 홈미팅 식탁' />
                  </button>
                  <div className='promotion-content'>
                    <h3>연합 홈미팅</h3>
                    <p>11월 홈미팅 컨셉은 '플리마켓'이었어요. 본인은 잘 안 쓰지만 누군가에게는 소중하게 쓰일 수 있는 물건들을 가져와 저렴하게 판매했는데요. 예쁜 옷과 샌들, 액세서리 등 다양한 물건을 저렴하게 겟 할 수 있는 기회였습니다. 그리고 풍성한 식탁이 빠질 수 없죠. 이날 유린기, 토마토 샤브 샐러드, 라따뚜이, 콩나물 잡채, 지코바 등 근사한 요리들이 식탁을 가득 채웠어요.</p>
                  </div>
                </article>
                <article className='promotion-card'>
                  <button
                    type='button'
                    className='promotion-visual highlight-visual'
                    onClick={() => openHighlight('/highlight-cooking-visit.jpg', 'highlight-cooking-visit', '출장 쿠킹클래스')}
                    aria-label='사진 크게 보기'
                  >
                    <img src='/highlight-cooking-visit.jpg' alt='출장 쿠킹클래스' />
                  </button>
                  <div className='promotion-content'>
                    <h3>출장 쿠킹클래스</h3>
                    <p>임신과 건강상 등의 이유로 다산 홈미팅이나 분당 퀸요리 클래스에 참여할 수 없는 분도 계시죠. 그 분을 위해 출장 쿠킹클래스를 다녀왔어요. 이번 출장 쿠킹클래스에서는 냉채족발, 매콤오징어쌈, 찹쌀초콜릿케이크 알려드렸습니다. 요리는 배우고 싶은데 멀리 움직이기 힘드신 분들이라면 부담갖지 마시고 출장 쿠킹클래스 신청해 주세요!</p>
                  </div>
                </article>
              </CardCarousel>
            </div>
          </section>


          <section id="services" className="landing-section">
            <div className="container">
              <div className="landing-section-header">
                <h2>주희의 추천템</h2>
              </div>
              <div className='promotion-list recommend-list'>
                <article className='promotion-card'>
                  <div className='promotion-visual'>
                    <img src='/recommend-begin.jpg' alt='뉴트리라이트 비긴' />
                  </div>
                  <div className='promotion-content'>
                    <h3>[뉴트리라이트] 비긴</h3>
                    <p>유익균이 필요로 하는 영양원을 공급해 건강한 장 환경의 토대를 만들어가는 데일리 장 건강 스타터입니다.</p>
                    <ExternalLink href='https://www.amway.co.kr/shop/nutrition/basic/probiotic-fibers/p/342624K' className='btn btn-primary' ariaLabel='제품 자세히 보기' track={{ contentType: 'recommend', contentId: '342624K', contentName: '뉴트리라이트 비긴' }}>자세히 보기</ExternalLink>
                  </div>
                </article>
                <article className='promotion-card'>
                  <div className='promotion-visual'>
                    <img src='/recommend-jelly-cleanser.jpg' alt='아티스트리 스킨 뉴트리션 밸런싱 젤리 클렌저' />
                  </div>
                  <div className='promotion-content'>
                    <h3>[아티스트리] 스킨 뉴트리션 밸런싱 젤리 클렌저</h3>
                    <p>피부에는 순한 약산성, 젤리처럼 찰진 거품으로 잔여감 없이 말끔하게 클렌징해 주는 젤 클렌저입니다.</p>
                    <ExternalLink href='https://www.amway.co.kr/beauty-solution2/p/123792J' className='btn btn-primary' ariaLabel='제품 자세히 보기' track={{ contentType: 'recommend', contentId: '123792J', contentName: '아티스트리 스킨 뉴트리션 밸런싱 젤리 클렌저' }}>자세히 보기</ExternalLink>
                  </div>
                </article>
                <article className='promotion-card'>
                  <div className='promotion-visual'>
                    <img src='/recommend-sa8-prewash.jpg' alt='SA8 프리워시 스프레이 세제' />
                  </div>
                  <div className='promotion-content'>
                    <h3>[암웨이홈] SA8 프리워시 스프레이 세제</h3>
                    <p>기름·오일·잉크·구두약 등 찌든 때와 얼룩 제거에 효과적인, 생분해성 계면활성제를 함유한 세탁 전 프리워시 스프레이 세제입니다.</p>
                    <ExternalLink href='https://www.amway.co.kr/shop/home/detergent/laundry-care/p/110403K' className='btn btn-primary' ariaLabel='제품 자세히 보기' track={{ contentType: 'recommend', contentId: '110403K', contentName: 'SA8 프리워시 스프레이 세제' }}>자세히 보기</ExternalLink>
                  </div>
                </article>
              </div>
            </div>
          </section>



          {/* 하단 상담 CTA — 나중에 다시 활용할 예정으로 숨김 처리
          <section
            className="landing-cta"
            aria-labelledby="landing-cta-title"
          >
            <div className="container">
              <h2 id="landing-cta-title">
                지금 바로 웰니스 AI 상담을 시작하세요
              </h2>
              <p>
                카카오톡과 웹뷰 Mini-App으로 끝나는 새로운 건강 상담의
                기준. 암웨이 웰니스 AI와 함께 정직한 건강 관리를
                시작하세요.
              </p>
              <div className="landing-cta-actions">
                <Link to="/chat" className="btn btn-primary btn-lg">
                  상담 시작하기
                </Link>
                <Link to="/body" className="btn btn-outline btn-lg">
                  체성분 분석
                </Link>
              </div>
            </div>
          </section>
          */}

      {lightboxSrc && (
        <div
          className='lightbox'
          role='dialog'
          aria-modal='true'
          aria-label='사진 크게 보기'
          onClick={() => setLightboxSrc(null)}
          onKeyDown={(ev) => {
            if (ev.key === 'Escape') setLightboxSrc(null)
          }}
          tabIndex={-1}
          ref={(el) => el?.focus()}
        >
          <img src={lightboxSrc} alt='확대된 사진' />
        </div>
      )}
    </PageLayout>
  )
}

