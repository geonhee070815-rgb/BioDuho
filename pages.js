/* ============================================
   Page Content Templates for BioduHo Website
   B2B 프리미엄 딸기 생산·유통 플랫폼
   ============================================ */

// ==========================================
// HOME PAGE
// ==========================================
function homePage() {
    return `
    <!-- Hero Section -->
    <section class="hero" id="hero">
        <div class="hero-bg-pattern"></div>
        <div class="hero-particles" id="hero-particles"></div>
        <div class="hero-container">
            <div class="hero-content">
                <h1 class="hero-title">
                    최상의 재료가<br><span class="highlight">최고의 걸작</span>을 낳습니다
                </h1>
                <p class="hero-description">
                    (농)바이오두호는 설향·금실·죽향 프리미엄 딸기 생산·유통과 우수 품종 육묘 사업을 영위하며, B2B 파트너와 농가에 최적의 가치를 제공합니다.
                </p>
                <div class="hero-buttons">
                    <a href="#/products" class="btn btn-primary">
                        <span>제품 알아보기</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </a>
                    <a href="#/contact" class="btn btn-outline">납품 문의</a>
                </div>
                <div class="hero-trust-badges">
                    <div class="trust-badge">
                        <span class="trust-icon"><span class="emoji-icon"><span class="emoji-icon">🏆</span></span></span>
                        <span class="trust-text">10년+ 재배 노하우</span>
                    </div>
                    <div class="trust-badge">
                        <span class="trust-icon"><span class="emoji-icon"><span class="emoji-icon">🚛</span></span></span>
                        <span class="trust-text">콜드체인 당일 배송</span>
                    </div>
                </div>
            </div>

            <div class="hero-visual" aria-hidden="true">
                <div class="hero-orb hero-orb-1"></div>
                <div class="hero-orb hero-orb-2"></div>
                <div class="hero-orb hero-orb-3"></div>
                <div class="hero-ring hero-ring-1"></div>
                <div class="hero-ring hero-ring-2"></div>
                <div class="hero-float-card hero-float-1">
                    <div class="hf-num">10<span>년+</span></div>
                    <div class="hf-label">재배 노하우</div>
                </div>
                <div class="hero-float-card hero-float-2">
                    <div class="hf-icon"><span class="emoji-icon"><span class="emoji-icon">🍓</span></span></div>
                    <div class="hf-label">설향 · 금실 · 죽향</div>
                </div>
                <div class="hero-visual-mark">
                    <span>PREMIUM</span>
                    <span>B2B</span>
                </div>
            </div>
        </div>
        <div class="hero-scroll-indicator">
            <div class="scroll-mouse">
                <div class="scroll-wheel"></div>
            </div>
            <span>Scroll</span>
        </div>
    </section>

    

    <!-- About Preview -->
    <section class="about-preview">
        <div class="about-preview-grid">

            <div class="about-preview-content">
                <div class="section-label animate-on-scroll">회사소개</div>
                <h2 class="section-title animate-on-scroll animate-delay-1">타협하지 않는 기준,<br>완벽한 한 알의 탄생</h2>
                <p class="section-subtitle animate-on-scroll animate-delay-2">
                    최고를 고집하는 파트너를 위한 최고의 선택. 데이터 기반의 정밀 농업과 철저한 품질 관리로 차원이 다른 프리미엄 딸기와 우량 모종을 공급합니다.
                </p>
                <div class="about-values animate-on-scroll animate-delay-3">
                    <div class="about-value-item">
                        <div class="about-value-icon"><span class="emoji-icon"><span class="emoji-icon">🌱</span></span></div>
                        <div class="about-value-text">
                            <h4>첨단 스마트팜 환경 제어</h4>
                            <p>빅데이터와 생육 알고리즘을 통해 24시간 최적의 환경(온도·습도·광량)을 제어하여 균일한 고품질 딸기를 생산합니다.</p>
                        </div>
                    </div>
                    <div class="about-value-item">
                        <div class="about-value-icon"><span class="emoji-icon"><span class="emoji-icon">✨</span></span></div>
                        <div class="about-value-text">
                            <h4>엄격한 품질 관리</h4>
                            <p>갓 딴 싱그러움을 그대로. 수확부터 선별, 포장, 배송 전 과정에 완벽한 온도 조절을 통해 최상의 신선도를 유지합니다.</p>
                        </div>
                    </div>
                    <div class="about-value-item">
                        <div class="about-value-icon"><span class="emoji-icon"><span class="emoji-icon">🤝</span></span></div>
                        <div class="about-value-text">
                            <h4>맞춤형 B2B 서비스</h4>
                            <p>백화점, 호텔 등 VIP 고객사의 요구에 맞춘 1:1 커스터마이징 납품 시스템과 안정적인 스케줄링을 제공합니다.</p>
                        </div>
                    </div>
                    <div class="about-value-item">
                        <div class="about-value-icon"><span class="emoji-icon"><span class="emoji-icon">🌱</span></span></div>
                        <div class="about-value-text">
                            <h4>고순도 우량 육묘 시스템</h4>
                            <p>검증된 기술력으로 질병에 강하고 수확량이 뛰어난 프리미엄 모종을 배양하여, 파트너 농가의 성공적인 비즈니스를 돕습니다.</p>
                        </div>
                    </div>
                </div>
                <a href="#/about" class="btn btn-outline animate-on-scroll animate-delay-4">더 알아보기 →</a>
            </div>

            <div class="about-history animate-on-scroll">
                <div class="history-header">
                    <h3 class="history-title">프리미엄을 향한 여정</h3>
                </div>
                <div class="history-timeline">
                    <div class="history-item">
                        <div class="history-year">2015</div>
                        <div class="history-dot"></div>
                        <div class="history-content">
                            <h4>(농)바이오두호 창립</h4>
                            <p>천안시에서 설향 재배를 시작으로 사업 개시</p>
                        </div>
                    </div>
                    <div class="history-item">
                        <div class="history-year">2018</div>
                        <div class="history-dot"></div>
                        <div class="history-content">
                            <h4>스마트팜 기술 도입</h4>
                            <p>환경 제어 시스템 설치, 금실 품종 재배 개시</p>
                        </div>
                    </div>
                    <div class="history-item">
                        <div class="history-year">2020</div>
                        <div class="history-dot"></div>
                        <div class="history-content">
                            <h4>육묘 사업부 설립</h4>
                            <p>우수 품종 모종 생산·공급으로 농가 지원 시작</p>
                        </div>
                    </div>
                    <div class="history-item">
                        <div class="history-year">2022</div>
                        <div class="history-dot"></div>
                        <div class="history-content">
                            <h4>B2B 납품 본격화</h4>
                            <p>백화점·호텔 채널 계약 체결, 콜드체인 시스템 구축</p>
                        </div>
                    </div>
                    <div class="history-item">
                        <div class="history-year">2024</div>
                        <div class="history-dot"></div>
                        <div class="history-content">
                            <h4>스마트팜 2호 단지 완공</h4>
                            <p>생산 규모 확대 및 죽향 품종 재배 개시</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>


    <!-- Business Areas -->
    <section class="business-areas">
        <div class="business-areas-header">
            <div class="section-label animate-on-scroll">사업 영역</div>
            <h2 class="section-title animate-on-scroll animate-delay-1">바이오두호의 2대 핵심 사업</h2>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                프리미엄 딸기 생산·유통과 육묘 사업을 양대 축으로 딸기 산업의 가치 사슬을 이끕니다.
            </p>
        </div>
        <div class="business-areas-grid">
            <div class="business-area-card animate-on-scroll">
                <div class="business-area-image">
                    <img src="images/strawberry-production.png" alt="스마트팜 딸기 생산">
                </div>
                <div class="business-area-body">
                    <div class="business-area-icon"><span class="emoji-icon">🍓</span></div>
                    <span class="business-area-tag">프리미엄 딸기</span>
                    <h3>딸기 생산·유통</h3>
                    <p>설향·금실·죽향 세 가지 품종을 스마트팜 기술로 재배하여, 베이커리·백화점·호텔 등 B2B 파트너에게 콜드체인 당일 배송으로 안정적으로 공급합니다.</p>
                    <div class="business-area-features">
                        <span>설향 · 금실 · 죽향</span>
                        <span>B2B 맞춤 공급</span>
                        <span>콜드체인 배송</span>
                    </div>
                </div>
            </div>
            <div class="business-area-card animate-on-scroll animate-delay-1">
                <div class="business-area-image">
                    <img src="images/seedling-nursery.png" alt="딸기 육묘 식물공장">
                </div>
                <div class="business-area-body">
                    <div class="business-area-icon"><span class="emoji-icon">🌱</span></div>
                    <span class="business-area-tag">육묘 사업</span>
                    <h3>딸기 육묘(모종) 생산·공급</h3>
                    <p>우수 품종의 건강하고 틀실한 딸기 모종을 생산하여 농가에 공급합니다. 병해충 없는 건강한 묘로 농가의 안정적인 딸기 생산을 지원하고, 향후 인공동굴 식물공장을 통해 연중 안정 공급 체계를 구축할 계획입니다.</p>
                    <div class="business-area-features">
                        <span>우수 품종 모종</span>
                        <span>농가 지원</span>
                        <span>연중 공급 목표</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Cave Vision Section -->
    <section class="cave-vision-section">
        <div class="cave-vision-container">
            <div class="cave-vision-content">
                <div class="section-label animate-on-scroll">Our vision</div>
                <h2 class="section-title animate-on-scroll animate-delay-1">기후의 한계를 지운 공간,<br>육묘의 미래를 설계하다</h2>
                <p class="section-subtitle animate-on-scroll animate-delay-2">
                    바이오두호는 세종시에 인공동굴을 조성하고, 이 공간 고유의 항온·항습 인프라를 극대화한 혁신적인 딸기 육묘 식물공장 구축을 준비하고 있습니다
                </p>
                <div class="cave-features animate-on-scroll animate-delay-3">
                    <div class="cave-feature">
                        <div class="cave-feature-icon"><span class="emoji-icon"><span class="emoji-icon">🏔️</span></span></div>
                        <div class="cave-feature-text">
                            <h4>자연 항온·항습 환경</h4>
                            <p>동굴 내부의 연중 일정한 온도·습도로 하절기 고온 문제를 해결하여 연중 안정적인 육묘가 가능합니다.</p>
                        </div>
                    </div>
                    <div class="cave-feature">
                        <div class="cave-feature-icon"><span class="emoji-icon"><span class="emoji-icon">🌱</span></span></div>
                        <div class="cave-feature-text">
                            <h4>우수한 묘 품질</h4>
                            <p>최적화된 환경에서 기존 노지 육묘 대비 병해충에 강하고 활착률이 높은 건강한 모종을 생산합니다.</p>
                        </div>
                    </div>
                    <div class="cave-feature">
                        <div class="cave-feature-icon">⚙️</div>
                        <div class="cave-feature-text">
                            <h4>스마트팜 융합</h4>
                            <p>IoT 센서와 AI 기술을 접목한 식물공장으로 대량 생산 체계를 구축합니다.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA Section -->
    <section class="cta-section">
        <div class="cta-content">
            <div class="section-label animate-on-scroll">문의하기</div>
            <h2 class="section-title animate-on-scroll animate-delay-1">
                프리미엄 딸기 납품 문의
            </h2>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                설향·금실·죽향 프리미엄 딸기로 비즈니스에 특별한 가치를 더하세요.
            </p>
            <a href="#/contact" class="btn btn-primary animate-on-scroll animate-delay-3">
                납품 문의하기 →
            </a>
        </div>
    </section>
    `;
}

// ==========================================
// ABOUT PAGE
// ==========================================
function aboutPage() {
    return `
    <!-- Page Hero -->
    <section class="page-hero">
        <div class="container">
            <div class="section-label animate-on-scroll">ABOUT US</div>
            <h1 class="section-title animate-on-scroll animate-delay-1">프리미엄 딸기의 기준을<br>새롭게 정의합니다</h1>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                (농)바이오두호는 10년 이상의 재배 노하우와 스마트팜 기술력으로 대한민국 최고 품질의 프리미엄 딸기를 생산·유통하고, 우수 품종 육묘를 통해 농가의 안정적인 생산을 지원하는 전문기업입니다.
            </p>
        </div>
    </section>

    <!-- Company Story -->
    <section class="company-story">
        <div class="story-grid">

            <div class="story-content">
                <div class="section-label animate-on-scroll">OUR STORY</div>
                <h3 class="animate-on-scroll animate-delay-1">딸기에 대한 열정이<br>프리미엄을 만듭니다</h3>
                <p class="animate-on-scroll animate-delay-2">
                    (농)바이오두호는 <strong>"최고의 딸기를 만들자"</strong>는 단순하지만 확고한 신념으로 시작되었습니다.
                    설향, 금실, 죽향 세 가지 품종을 재배하며, 특히 죽향은
                    대한민국을 대표하는 프리미엄 딸기로서
                    호텔, 백화점, 고급 베이커리에 공급되고 있습니다.
                </p>
                <p class="animate-on-scroll animate-delay-3">
                    단순한 농산물 공급을 넘어, B2B 파트너 여러분의 비즈니스 성공을 함께 만들어가는
                    믿을 수 있는 파트너가 되겠습니다. 품종별 맞춤 규격, 안정적인 정기 납품,
                    콜드체인 당일 배송까지. 바이오두호만의 차별화된 서비스를 경험해 보세요.
                </p>
                <p class="animate-on-scroll animate-delay-4">
                    또한 우수 품종의 건강한 딸기 모종을 생산·공급하는 육묘 사업을 통해
                    농가의 안정적인 딸기 생산을 지원하고 있으며,
                    향후 인공 동굴을 활용한 연중 육묘 생산 체계를 구축할 계획입니다.
                </p>
            </div>

            <div class="story-visual animate-on-scroll animate-delay-2">
                <div class="story-visual-frame">
                    <img src="images/strawberry-jukhyang.jpg" alt="바이오두호 프리미엄 딸기" class="story-visual-image">
                    <div class="story-visual-overlay"></div>
                    
                </div>
            </div>
        </div>
    </section>


    <!-- Core Values -->
    <section class="core-values">
        <div class="values-header">
            <div class="section-label animate-on-scroll">CORE VALUES</div>
            <h2 class="section-title animate-on-scroll animate-delay-1">바이오두호의 핵심 가치</h2>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                네 가지 핵심 가치를 바탕으로 최고의 품질을 약속합니다.
            </p>
        </div>
        <div class="values-grid">
            <div class="value-card animate-on-scroll">
                <div class="value-card-icon"><span class="emoji-icon"><span class="emoji-icon">🏅</span></span></div>
                <h4>품질 최우선</h4>
                <p>한 알 한 알 엄격한 품질 기준을 적용하여 최상급 딸기만을 선별합니다.</p>
            </div>
            <div class="value-card animate-on-scroll animate-delay-1">
                <div class="value-card-icon"><span class="emoji-icon"><span class="emoji-icon">🔬</span></span></div>
                <h4>기술 혁신</h4>
                <p>스마트팜 기술 R&D에 지속 투자하여 재배 환경을 최적화합니다.</p>
            </div>
            <div class="value-card animate-on-scroll animate-delay-2">
                <div class="value-card-icon"><span class="emoji-icon"><span class="emoji-icon">🤝</span></span></div>
                <h4>파트너 상생</h4>
                <p>고객사와의 긴밀한 소통을 통해 맞춤형 솔루션을 제공합니다.</p>
            </div>
            <div class="value-card animate-on-scroll animate-delay-3">
                <div class="value-card-icon"><span class="emoji-icon"><span class="emoji-icon">🌱</span></span></div>
                <h4>친환경 경영</h4>
                <p>천연 무농약 농법을 사용하여 소비자의 건강과 아름다운 환경 보전을 추구하는 경영을 합니다.</p>
            </div>
        </div>
    </section>

    <!-- Patents -->
    <section class="patents-section">
        <div class="container">
            <div class="section-label animate-on-scroll">PATENTS</div>
            <h2 class="section-title animate-on-scroll animate-delay-1">바이오두호의 기술 특허</h2>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                독자적인 연구개발을 통해 취득한 특허 기술로 품질과 생산성을 동시에 실현합니다.
            </p>
            <div class="patent-grid">
                <div class="patent-card animate-on-scroll">
                    <div class="patent-image-placeholder">
                        <span class="patent-placeholder-icon"><span class="emoji-icon">📄</span></span>
                        <p class="patent-placeholder-text">특허 이미지 준비 중</p>
                    </div>
                    <div class="patent-info">
                        <span class="patent-badge">특허 등록</span>
                        <h4 class="patent-title">특허명을 입력해 주세요</h4>
                        <p class="patent-desc">특허에 대한 간략한 설명을 입력해 주세요.</p>
                        <span class="patent-number">특허 제 000000 호</span>
                    </div>
                </div>
                <div class="patent-card animate-on-scroll animate-delay-1">
                    <div class="patent-image-placeholder">
                        <span class="patent-placeholder-icon"><span class="emoji-icon">📄</span></span>
                        <p class="patent-placeholder-text">특허 이미지 준비 중</p>
                    </div>
                    <div class="patent-info">
                        <span class="patent-badge">특허 등록</span>
                        <h4 class="patent-title">특허명을 입력해 주세요</h4>
                        <p class="patent-desc">특허에 대한 간략한 설명을 입력해 주세요.</p>
                        <span class="patent-number">특허 제 000000 호</span>
                    </div>
                </div>
                <div class="patent-card animate-on-scroll animate-delay-2">
                    <div class="patent-image-placeholder">
                        <span class="patent-placeholder-icon"><span class="emoji-icon">📄</span></span>
                        <p class="patent-placeholder-text">특허 이미지 준비 중</p>
                    </div>
                    <div class="patent-info">
                        <span class="patent-badge">특허 등록</span>
                        <h4 class="patent-title">특허명을 입력해 주세요</h4>
                        <p class="patent-desc">특허에 대한 간략한 설명을 입력해 주세요.</p>
                        <span class="patent-number">특허 제 000000 호</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
        <div class="cta-content">
            <h2 class="section-title animate-on-scroll">
                귀사의 브랜드에 품격을 더하는 가장 완벽한 선택
            </h2>
            <p class="section-subtitle animate-on-scroll animate-delay-1">
                프리미엄 딸기 납품에 대해 더 알고 싶으시다면 언제든지 문의해 주세요.
            </p>
            <a href="#/contact" class="btn btn-primary animate-on-scroll animate-delay-2">문의하기 →</a>
        </div>
    </section>
    `;
}

// ==========================================
// PRODUCTS PAGE
// ==========================================
function productsPage() {
    return `
    <!-- Page Hero -->
    <section class="page-hero">
        <div class="container">
            <div class="section-label animate-on-scroll">OUR PRODUCTS</div>
            <h1 class="section-title animate-on-scroll animate-delay-1">프리미엄 딸기 라인업</h1>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                설향·금실·죽향, 세 가지 엄선된 품종으로 고객사의 니즈에 최적화된 딸기를 제공합니다.
            </p>
        </div>
    </section>

    <!-- Product Details -->
    <div class="products-grid">
        <div class="product-detail-card animate-on-scroll">
            <div class="product-detail-info">
                <span class="product-card-tag">STANDARD</span>
                <h3>설향 (雪香)</h3>
                <p>
                    대한민국 대표 딸기 품종인 설향은 달콤한 향기와 풍부한 과즙,
                    부드러운 식감이 조화롭게 어우러진 품종입니다.
                    카페 생과일 음료, 디저트 토핑, 샐러드 등
                    다양한 메뉴에 범용적으로 활용하기 좋습니다.
                </p>
                <div class="product-features">
                    <span class="product-feature">달콤한 향</span>
                    <span class="product-feature">풍부한 과즙</span>
                    <span class="product-feature">범용 활용</span>
                    <span class="product-feature">안정적 공급</span>
                </div>
            </div>
            <div class="product-detail-image">
                <img src="images/설향딸기.jpeg" alt="설향 딸기">
            </div>
        </div>

        <div class="product-detail-card animate-on-scroll">
            <div class="product-detail-info">
                <span class="product-card-tag">PREMIUM</span>
                <h3>금실 (錦實)</h3>
                <p>
                    단단한 과육과 탁월한 보존성을 자랑하는 금실은
                    유통 과정에서의 높은 내구성 덕분에 형태가 잘 유지되어
                    백화점 선물세트, 매장 진열용 트레이 등
                    프리미엄 유통 채널에서 높은 평가를 받고 있습니다.
                </p>
                <div class="product-features">
                    <span class="product-feature">단단한 과육</span>
                    <span class="product-feature">우수한 보존성</span>
                    <span class="product-feature">프리미엄 외관</span>
                    <span class="product-feature">선물세트 적합</span>
                </div>
            </div>
            <div class="product-detail-image">
                <img src="images/금실딸기.jpeg" alt="금실 딸기">
            </div>
        </div>

        <div class="product-detail-card animate-on-scroll">
            <div class="product-detail-info">
                <span class="product-card-tag">ULTRA PREMIUM</span>
                <h3>죽향 (竹香)</h3>
                <p>
                    바이오두호의 대표 프리미엄 품종인 죽향은
                    대과 중심의 아름다운 형태와 탁월한 당도, 그리고 은은한 복숭아 향이 특징입니다.
                    고급 베이커리의 케이크 데코레이션, 호텔 디저트 뷔페,
                    백화점 프리미엄 코너 등 최상급 품질이 요구되는 곳에 납품됩니다.
                </p>
                <div class="product-features">
                    <span class="product-feature">대과 · 높은 당도</span>
                    <span class="product-feature">복숭아 향</span>
                    <span class="product-feature">호텔·백화점 납품</span>
                    <span class="product-feature">케이크 데코 최적</span>
                </div>
            </div>
            <div class="product-detail-image">
                <img src="images/strawberry-jukhyang.jpg" alt="죽향 딸기">
            </div>
        </div>
    </div>

    <!-- Quality Management -->
    <section class="quality-section">
        <div class="quality-header">
            <div class="section-label animate-on-scroll">QUALITY CONTROL</div>
            <h2 class="section-title animate-on-scroll animate-delay-1">엄격한 품질 관리 프로세스</h2>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                재배부터 배송까지, 모든 과정에서 최고의 품질을 보장합니다.
            </p>
        </div>
        <div class="quality-steps">
            <div class="quality-step animate-on-scroll">
                <div class="quality-step-number">1</div>
                <div class="quality-step-icon"><span class="emoji-icon"><span class="emoji-icon">🌱</span></span></div>
                <h4>스마트 재배</h4>
                <p>IoT 센서로 온도, 습도, CO₂를 실시간 모니터링하며 최적 환경을 유지합니다.</p>
            </div>
            <div class="quality-step animate-on-scroll animate-delay-1">
                <div class="quality-step-number">2</div>
                <div class="quality-step-icon"><span class="emoji-icon"><span class="emoji-icon">🔍</span></span></div>
                <h4>선별 검수</h4>
                <p>크기, 형태, 당도, 색상을 기준으로 다단계 선별 과정을 거칩니다.</p>
            </div>
            <div class="quality-step animate-on-scroll animate-delay-2">
                <div class="quality-step-number">3</div>
                <div class="quality-step-icon"><span class="emoji-icon"><span class="emoji-icon">📦</span></span></div>
                <h4>프리미엄 포장</h4>
                <p>충격 방지 특수 포장재와 맞춤형 패키지로 완벽하게 포장합니다.</p>
            </div>
            <div class="quality-step animate-on-scroll animate-delay-3">
                <div class="quality-step-number">4</div>
                <div class="quality-step-icon"><span class="emoji-icon"><span class="emoji-icon">🚛</span></span></div>
                <h4>콜드체인 배송</h4>
                <p>수확 후 2시간 이내 콜드체인 시스템으로 신선도를 유지합니다.</p>
            </div>
        </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
        <div class="cta-content">
            <h2 class="section-title animate-on-scroll">
                맞춤형 납품 상담을<br>받아보세요
            </h2>
            <p class="section-subtitle animate-on-scroll animate-delay-1">
                필요한 품종, 규격, 수량에 맞춰 최적의 납품 방안을 제안해 드립니다.
            </p>
            <a href="#/contact" class="btn btn-primary animate-on-scroll animate-delay-2">견적 요청 →</a>
        </div>
    </section>
    `;
}

// ==========================================
// PARTNERS PAGE
// ==========================================
function partnersPage() {
    return `
    <!-- Page Hero -->
    <section class="page-hero">
        <div class="container">
            <div class="section-label animate-on-scroll">PARTNERS</div>
            <h1 class="section-title animate-on-scroll animate-delay-1">함께 성장하는 파트너십</h1>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                설향·금실·죽향 프리미엄 딸기로 파트너 여러분의 비즈니스 가치를 높여드립니다.
            </p>
        </div>
    </section>

    <!-- Partner Categories Detail -->
    <section class="partners-detail">
        <div class="partners-detail-grid">
            <div class="partner-detail-card animate-on-scroll">
                <div class="partner-detail-content">
                    <h3><span class="emoji-icon"><span class="emoji-icon">🧁</span></span> 베이커리 & 카페</h3>
                    <p>죽향·설향 딸기로 프리미엄 디저트의 품격을 높여드립니다. 케이크, 타르트, 생과일 음료 등 다양한 메뉴에 활용 가능합니다.</p>
                    <div class="partner-benefits">
                        <div class="partner-benefit">주 2~3회 정기 배송</div>
                        <div class="partner-benefit">케이크 데코용 죽향 특선 규격</div>
                        <div class="partner-benefit">시즌별 맞춤 품종 제안</div>
                    </div>
                </div>
            </div>
            <div class="partner-detail-card animate-on-scroll animate-delay-1">
                <div class="partner-detail-content">
                    <h3><span class="emoji-icon"><span class="emoji-icon">🏬</span></span> 백화점 & 마트</h3>
                    <p>금실·죽향으로 프리미엄 매장에 맞는 품격 있는 딸기 상품을 제공합니다. 선물세트, 매장 진열용 트레이 등 다양한 패키징이 가능합니다.</p>
                    <div class="partner-benefits">
                        <div class="partner-benefit">프리미엄 선물세트 패키징</div>
                        <div class="partner-benefit">MD 맞춤 상품 기획</div>
                        <div class="partner-benefit">시즌 프로모션 지원</div>
                    </div>
                </div>
            </div>
            <div class="partner-detail-card animate-on-scroll animate-delay-2">
                <div class="partner-detail-content">
                    <h3><span class="emoji-icon"><span class="emoji-icon">🏨</span></span> 호텔 & 레스토랑</h3>
                    <p>죽향 프리미엄 딸기로 파인다이닝과 뷔페에 어울리는 최고급 품질을 공급합니다. 쉐프 요청에 맞춘 맞춤 규격 서비스를 제공합니다.</p>
                    <div class="partner-benefits">
                        <div class="partner-benefit">쉐프 맞춤 규격 공급</div>
                        <div class="partner-benefit">새벽 배송 가능</div>
                        <div class="partner-benefit">이벤트 대량 공급</div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Partnership Process -->
    <section class="partnership-process">
        <div class="process-header">
            <div class="section-label animate-on-scroll">PROCESS</div>
            <h2 class="section-title animate-on-scroll animate-delay-1">파트너 계약 프로세스</h2>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                간단한 4단계로 바이오두호와 파트너십을 시작하실 수 있습니다.
            </p>
        </div>
        <div class="process-steps">
            <div class="process-step animate-on-scroll">
                <div class="process-step-number">01</div>
                <div class="process-step-content">
                    <h4>문의 & 상담</h4>
                    <p>필요한 품종, 규격, 수량 등을 말씀해 주시면 담당자가 맞춤 상담을 진행합니다.</p>
                </div>
            </div>
            <div class="process-step animate-on-scroll animate-delay-1">
                <div class="process-step-number">02</div>
                <div class="process-step-content">
                    <h4>샘플 시식</h4>
                    <p>실제 납품될 딸기 샘플을 무료로 보내드립니다. 품질을 직접 확인해 보세요.</p>
                </div>
            </div>
            <div class="process-step animate-on-scroll animate-delay-2">
                <div class="process-step-number">03</div>
                <div class="process-step-content">
                    <h4>계약 & 스케줄 조율</h4>
                    <p>납품 조건, 배송 스케줄, 결제 조건 등을 확정하고 계약을 체결합니다.</p>
                </div>
            </div>
            <div class="process-step animate-on-scroll animate-delay-3">
                <div class="process-step-number">04</div>
                <div class="process-step-content">
                    <h4>정기 납품 시작</h4>
                    <p>합의된 스케줄에 따라 콜드체인 시스템으로 신선한 딸기를 정기 납품합니다.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- CTA -->
    <section class="cta-section">
        <div class="cta-content">
            <h2 class="section-title animate-on-scroll">
                파트너십을 시작하세요
            </h2>
            <p class="section-subtitle animate-on-scroll animate-delay-1">
                무료 샘플 시식부터 시작해 보세요. 품질에 만족하실 겁니다.
            </p>
            <a href="#/contact" class="btn btn-primary animate-on-scroll animate-delay-2">파트너 문의 →</a>
        </div>
    </section>
    `;
}

// ==========================================
// CONTACT PAGE
// ==========================================
function contactPage() {
    return `
    <!-- Page Hero -->
    <section class="page-hero">
        <div class="container">
            <div class="section-label animate-on-scroll">CONTACT US</div>
            <h1 class="section-title animate-on-scroll animate-delay-1">문의하기</h1>
            <p class="section-subtitle animate-on-scroll animate-delay-2">
                프리미엄 딸기 납품에 대해 궁금한 점이 있으시면 언제든지 연락해 주세요.
            </p>
        </div>
    </section>

    <!-- Contact Section -->
    <section class="contact-section">
        <div class="contact-grid">
            <div class="contact-form-wrapper animate-on-scroll">
                <h3>납품 / 견적 문의</h3>
                <p>아래 양식을 작성해 주시면 담당자가 빠르게 연락드리겠습니다.</p>
                <form id="contact-form" onsubmit="handleFormSubmit(event)">
                    <div class="form-row">
                        <div class="form-group">
                            <label>회사명 / 상호 <span class="required">*</span></label>
                            <input type="text" class="form-input" id="company-name" placeholder="회사명을 입력해 주세요" required>
                        </div>
                        <div class="form-group">
                            <label>담당자명 <span class="required">*</span></label>
                            <input type="text" class="form-input" id="contact-name" placeholder="성함을 입력해 주세요" required>
                        </div>
                    </div>
                    <div class="form-row">
                        <div class="form-group">
                            <label>연락처 <span class="required">*</span></label>
                            <input type="tel" class="form-input" id="contact-phone" placeholder="010-0000-0000" required>
                        </div>
                        <div class="form-group">
                            <label>이메일 <span class="required">*</span></label>
                            <input type="email" class="form-input" id="contact-email" placeholder="email@company.com" required>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>업종 선택</label>
                        <select class="form-select" id="contact-category">
                            <option value="">업종을 선택해 주세요</option>
                            <option value="bakery">베이커리 / 카페</option>
                            <option value="department">백화점 / 마트</option>
                            <option value="hotel">호텔 / 레스토랑</option>
                            <option value="other">기타</option>
                        </select>
                    </div>
                    <div class="form-group">
                        <label>관심 품종 (복수 선택 가능)</label>
                        <div class="form-checkbox-group">
                            <label class="form-checkbox">
                                <input type="checkbox" value="seolhyang"> 
                                <span class="checkmark"></span>
                                설향
                            </label>
                            <label class="form-checkbox">
                                <input type="checkbox" value="geumsil"> 
                                <span class="checkmark"></span>
                                금실 
                            </label>
                            <label class="form-checkbox">
                                <input type="checkbox" value="jukhyang"> 
                                <span class="checkmark"></span>
                                죽향 
                            </label>
                        </div>
                    </div>
                    <div class="form-group">
                        <label>문의 내용 <span class="required">*</span></label>
                        <textarea class="form-textarea" id="contact-message" placeholder="납품 희망 품종, 예상 수량, 배송 지역 등을 알려주시면 더 정확한 안내를 드릴 수 있습니다." required></textarea>
                    </div>
                    <button type="submit" class="btn btn-primary btn-submit">
                        <span>문의 보내기</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    </button>
                </form>
            </div>
            <div class="contact-info-wrapper">
                <div class="contact-info-card animate-on-scroll animate-delay-1">
                    <h3>연락처 정보</h3>
                    <div class="contact-info-item">
                        <div class="contact-info-icon"><span class="emoji-icon"><span class="emoji-icon">📞</span></span></div>
                        <div class="contact-info-text">
                            <h4>전화 문의</h4>
                            <p>010-8466-8070</p>
                            <p>부재시 이메일로 문의 부탁드립니다.</p>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon"><span class="emoji-icon"><span class="emoji-icon">📧</span></span></div>
                        <div class="contact-info-text">
                            <h4>이메일</h4>
                            <p>kkk@bioduho.co.kr</p>
                            <p>24시간 접수 가능</p>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon"><span class="emoji-icon"><span class="emoji-icon">📍</span></span></div>
                        <div class="contact-info-text">
                            <h4>본사</h4>
                            <p>세종특별자치시</p>
                            <p>(농)바이오두호</p>
                        </div>
                    </div>
                    <div class="contact-info-item">
                        <div class="contact-info-icon"><span class="emoji-icon">🕐</span></div>
                        <div class="contact-info-text">
                            <h4>영업시간</h4>
                            <p>월~금 09:00 ~ 18:00</p>
                            <p>일·공휴일 휴무</p>
                        </div>
                    </div>
                    <div class="contact-info-note">
                        문의 접수 후 <strong>영업일 기준 1일 이내</strong> 담당자가 연락드립니다.
                    </div>
                </div>
            </div>
        </div>
    </section>
    `;
}

// Form Submit Handler
function handleFormSubmit(event) {
    event.preventDefault();
    const btn = event.target.querySelector('.btn-submit');
    const originalHTML = btn.innerHTML;
    btn.innerHTML = '<span>✓ 문의가 접수되었습니다!</span>';
    btn.style.background = '#2E7D32';
    btn.disabled = true;

    setTimeout(() => {
        btn.innerHTML = originalHTML;
        btn.style.background = '';
        btn.disabled = false;
        event.target.reset();
    }, 3000);
}
