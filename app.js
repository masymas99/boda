document.addEventListener('DOMContentLoaded', () => {
    // --- Translation Database ---
    const translations = {
        ar: {
            page_title: "عبده عويس | معرض أعمال مونتاج الفيديو",
            logo_text: "عبده عويس",
            nav_home: "الرئيسية",
            nav_about: "نبذة",
            nav_portfolio: "معرض الأعمال",
            nav_courses: "الكورسات",
            whatsapp_btn: "تواصل واتساب",
            hero_welcome: "مرحباً بك في موقعي 👋",
            hero_title_name: "أهلاً، أنا <span class=\"gradient-text\">عبده عويس</span>",
            hero_subtitle: "صناعة فيديوهات عالية التأثير للعلامات التجارية، صناع المحتوى، والشركات",
            hero_desc: "مونتير فيديو محترف بخبرة في الريلز، مونتاج العقارات، البروموهات، والإعلانات القصيرة، مع تركيز على الإيقاع السريع، الألوان، الصوت، والكابشن لجعل كل فيديو أكثر جذبًا واحترافية.",
            hero_portfolio_btn: "تصفح الأعمال",
            hero_about_btn: "تعرف عليّ",
            stat_projects_num: "+50",
            stat_projects_lbl: "فيديو مونتاج",
            stat_clients_num: "+30",
            stat_clients_lbl: "عميل سعيد",
            stat_experience_num: "+4",
            stat_experience_lbl: "سنوات خبرة",
            about_badge: "👋 تعرف عليّ",
            about_title: "نبذة <span class=\"gradient-text\">شخصية</span>",
            about_title_name: "عبده عويس",
            about_subtitle: "تعرف على مسيرتي المهنية وشغفي في صناعة وتعديل الفيديوهات.",
            about_story_title: "قصتي وشغفي",
            about_story_desc_1: "أنا عبده عويس، مونتير فيديو محترف بخبرة واسعة في تحويل المشاهد الخام إلى قصص مرئية جذابة ومؤثرة. أعمل على مساعدة الشركات، صناع المحتوى، والوكالات العقارية في زيادة تفاعل جمهورهم وتحقيق أهدافهم التسويقية من خلال فيديوهات احترافية سريعة الإيقاع وتصاميم صوتية مميزة.",
            about_story_desc_2: "أركز دائمًا على ضبط الإيقاع، تناسق الألوان، هندسة الصوت النقية، وإضافة الكابشنز الاحترافية لضمان أن كل فيديو يحوز على اهتمام المشاهد من الثانية الأولى حتى الأخيرة.",
            badge_exp_lbl: "خبرة مونتاج",
            badge_sat_lbl: "رضا العملاء",
            about_skills_title: "المهارات والبرامج",
            skill_premiere: "بريمير | Premiere Pro",
            skill_ae: "أفتر إفكتس | After Effects",
            skill_resolve: "داڤينشي ريزولف | DaVinci Resolve",
            skill_audition: "أوديشن | Audition",
            skill_color: "تعديل الألوان | Color Grading",
            skill_sound: "الهندسة الصوتية | Sound Design",
            skill_captions: "كابشنز وتأثيرات | Captions & VFX",
            skill_pacing: "إيقاع سريع | Dynamic Pacing",
            portfolio_badge: "🎬 أعمالي",
            portfolio_title: "معرض الأعمال",
            portfolio_desc: "شاهد أحدث أعمالي في مختلف مجالات المونتاج",
            categories_title: "اختر مجال العمل",
            categories_subtitle: "اضغط على أي كرت لمشاهدة الأعمال",
            cat_reels_title: "مونتاج الريلز",
            cat_reels_desc: "فيديوهات قصيرة سريعة وجذابة لمنصات إنستغرام، تيك توك، فيسبوك، ويوتيوب شورتس.",
            cat_reels_count: "2 فيديوهات",
            cat_realestate_title: "فيديوهات العقارات",
            cat_realestate_desc: "فيديوهات عقارية سينمائية، جولات داخلية، بروموهات للعقارات الفاخرة، وإعلانات السوشيال ميديا.",
            cat_realestate_count: "2 فيديوهات",
            cat_promos_title: "بروموهات ترويجية",
            cat_promos_desc: "فيديوهات ترويجية احترافية للعلامات التجارية، المنتجات، الخدمات، والشركات.",
            cat_promos_count: "2 فيديوهات",
            cat_ads_title: "إعلانات سوشيال ميديا",
            cat_ads_desc: "فيديوهات عالية التأثير مصممة لجذب الانتباه وزيادة التفاعل والتحويلات.",
            cat_ads_count: "2 فيديوهات",
            cat_youtube_title: "مونتاج اليوتيوب",
            cat_youtube_desc: "مونتاج احترافي للفيديوهات الطويلة، مقدمات، كابشنز، ضبط الإيقاع، هندسة الصوت، وتصحيح الألوان.",
            cat_youtube_count: "2 فيديوهات",
            cat_colorsound_title: "تنسيق الألوان والصوت",
            cat_colorsound_desc: "تحسين المظهر والصوت النهائي لكل فيديو بألوان احترافية، صوت نقي، موسيقى ومؤثرات صوتية مميزة.",
            cat_colorsound_count: "2 فيديوهات",
            back_btn: "رجوع",
            proj1_title: "ريلز إنستغرام لمدرب لياقة بدنية",
            proj1_desc: "فيديو ريلز سريع يعتمد على الكابشنز الملونة والتأثيرات الصوتية الديناميكية لزيادة نسبة المشاهدة والتفاعل.",
            proj2_title: "عرض سينمائي لفيلا فاخرة بالتجمع الخامس",
            proj2_desc: "مونتاج جولة عقارية سينمائية مع تصحيح ألوان دافئ وانتقالات كاميرا سلسة تعكس فخامة وتفاصيل الفيلا.",
            proj3_title: "فيديو إطلاق تطبيق توصيل جديد",
            proj3_desc: "برومو حماسي يعرض واجهة التطبيق وطريقة الاستخدام مع إضافة تأثيرات بصرية متقدمة ومؤثرات صوتية ملائمة.",
            proj4_title: "إعلان فيسبوك لبراند عطور عالمي",
            proj4_desc: "مونتاج إعلاني جذاب يعتمد على اللقطات القريبة الفاخرة، التلوين السينمائي المميز، والموسيقى الهادئة المترابطة مع الإيقاع.",
            proj5_title: "فلوغ سفر سياحي في ماليزيا (15 دقيقة)",
            proj5_desc: "ترتيب وتنظيم المشاهد الطويلة، ضبط الإيقاع، إزالة الفراغات، إضافة مؤثرات صوتية وتلوين يبعث الحياة في مشاهد الطبيعة الساحرة.",
            proj6_title: "تصحيح ألوان وهندسة صوتية لفيلم قصير",
            proj6_desc: "معالجة المشاهد المصورة بكاميرات متعددة لتوحيد الألوان، وتوزيع الصوت مع فلاتر لتنقية الكلام والمؤثرات المحيطة.",
            proj7_title: "ريلز بودكاست تقني لصانع محتوى",
            proj7_desc: "تعديل فيديو بودكاست قصير مع إدخال مقاطع بي رول (B-Roll) مناسبة وتكبير بؤرة الكاميرا لمواكبة حديث المتكلم.",
            proj8_title: "جولة داخلية لشقة مودرن بمدينتي",
            proj8_desc: "مونتاج فيديو جولة عقارية سريع ومناسب لإنستغرام، يبرز جمال الإضاءة الطبيعية وتفاصيل الديكور الحديث للشقة.",
            proj9_title: "برومو تعريفي لكوفي شوب راقي",
            proj9_desc: "مونتاج فيديو تعريفي يعتمد على لقطات بطيئة (Slow motion) لتحضير القهوة، لإبراز الأجواء الهادئة والراقية للمكان.",
            proj10_title: "إعلان ترويجي لمتجر ملابس شبابي",
            proj10_desc: "مونتاج فيديو تسويقي مليء بالحركات السريعة والتأثيرات المبتكرة لعرض تشكيلة الملابس الصيفية الجديدة وزيادة المبيعات.",
            proj11_title: "فيديو تعليمي لتبسيط هندسة البرمجيات",
            proj11_desc: "مونتاج فيديو شرح طويل مع تقطيع مميز لحذف التأتأة، وإدراج صور تعبيرية ونصوص توضيحية لزيادة تركيز الطالب.",
            proj12_title: "تعديل الصوت والترددات لمشهد أكشن",
            proj12_desc: "هندسة وتصميم المؤثرات الصوتية (Foley) لمشهد قتال أكشن، وضبط توازن الأصوات الخلفية مع صوت الضربات والانفجارات.",
            proj_btn_watch: "شاهد العمل",
            course_badge: "🎓 منصة الكورسات",
            course_title: "دوراتي التعليمية",
            course_desc: "تعلم أسرار المونتاج الاحترافي، ضبط الألوان، والهندسة الصوتية لتبدأ مسيرتك كمونتير محترف.",
            course1_title: "دليل المونتاج الاحترافي ببرنامج Premiere Pro",
            course1_desc: "تعلم أساسيات وقواعد المونتاج الاحترافي، والقص، وضبط الصوت، وبناء الإيقاع البصري الجذاب.",
            course2_title: "أسرار تصحيح وتلوين الفيديو في DaVinci Resolve",
            course2_desc: "احترف تلوين المشاهد، تصحيح الإضاءة، وجعل فيديوهاتك تبدو سينمائية وجذابة للعين.",
            course3_title: "مونتاج الفيديوهات القصيرة (Reels & TikTok)",
            course3_desc: "تعلم كيفية صناعة فيديوهات قصيرة سريعة الانتشار مع إضافة مؤثرات صوتية وتأثيرات بصرية جذابة.",
            enroll_btn: "اشترك الآن",
            contact_modal_title: "📬 تواصل معي",
            contact_modal_subtitle: "يسعدني تلقي رسالتك، سأقوم بالرد عليك في أقرب وقت ممكن.",
            contact_label_name: "الاسم",
            contact_placeholder_name: "أدخل اسمك الكريم",
            contact_label_email: "البريد الإلكتروني",
            contact_placeholder_email: "name@example.com",
            contact_label_message: "الرسالة",
            contact_placeholder_message: "اكتب تفاصيل رسالتك هنا...",
            contact_submit_btn: "إرسال الرسالة",
            footer_text: "© 2026 عبده عويس. جميع الحقوق محفوظة."
        },
        en: {
            page_title: "Abdo Oweis | Video Editing Portfolio",
            logo_text: "Abdo Oweis",
            nav_home: "Home",
            nav_about: "About",
            nav_portfolio: "Portfolio",
            nav_courses: "Courses",
            whatsapp_btn: "WhatsApp",
            hero_welcome: "Welcome to my website 👋",
            hero_title_name: "Hi, I am <span class=\"gradient-text\">Abdo Oweis</span>",
            hero_subtitle: "Creating High-Impact Videos for Brands, Creators & Businesses",
            hero_desc: "Professional video editor with experience in reels, real estate editing, promos, and short ads, focusing on fast pacing, color grading, sound design, and captions to make every video more engaging and professional.",
            hero_portfolio_btn: "Browse Works",
            hero_about_btn: "About Me",
            stat_projects_num: "+50",
            stat_projects_lbl: "Videos Edited",
            stat_clients_num: "+30",
            stat_clients_lbl: "Happy Clients",
            stat_experience_num: "+4",
            stat_experience_lbl: "Years of Exp",
            about_badge: "👋 Meet Me",
            about_title: "About <span class=\"gradient-text\">Me</span>",
            about_title_name: "Abdo Oweis",
            about_subtitle: "Learn about my professional career and passion for video production and editing.",
            about_story_title: "My Story & Passion",
            about_story_desc_1: "I'm Abdo Oweis, a professional video editor with extensive experience in transforming raw footage into engaging and impactful visual stories. I help businesses, creators, and real estate agencies boost audience engagement and reach their marketing goals through high-paced editing and premium sound design.",
            about_story_desc_2: "I always focus on pacing, color grading, clean sound design, and adding professional captions to ensure every video grabs the viewer's attention from the first second to the last.",
            badge_exp_lbl: "Editing Experience",
            badge_sat_lbl: "Client Satisfaction",
            about_skills_title: "Skills & Software",
            skill_premiere: "Premiere Pro",
            skill_ae: "After Effects",
            skill_resolve: "DaVinci Resolve",
            skill_audition: "Adobe Audition",
            skill_color: "Color Grading",
            skill_sound: "Sound Design",
            skill_captions: "Captions & VFX",
            skill_pacing: "Dynamic Pacing",
            portfolio_badge: "🎬 My Works",
            portfolio_title: "Portfolio",
            portfolio_desc: "See my latest works in various video editing fields",
            categories_title: "Choose Work Field",
            categories_subtitle: "Click on any card to view works",
            cat_reels_title: "Reels Editing",
            cat_reels_desc: "Fast-paced, engaging short-form videos for Instagram, TikTok, Facebook, and YouTube Shorts.",
            cat_reels_count: "2 Videos",
            cat_realestate_title: "Real Estate Video",
            cat_realestate_desc: "Cinematic property videos, walkthroughs, luxury real estate promos, and social media ads.",
            cat_realestate_count: "2 Videos",
            cat_promos_title: "Promo Videos",
            cat_promos_desc: "Professional promotional videos for brands, products, services, and businesses.",
            cat_promos_count: "2 Videos",
            cat_ads_title: "Social Media Ads",
            cat_ads_desc: "High-impact videos designed to grab attention and increase engagement.",
            cat_ads_count: "2 Videos",
            cat_youtube_title: "YouTube Editing",
            cat_youtube_desc: "Clean long-form video editing, intros, subtitles, pacing, sound design, and color correction.",
            cat_youtube_count: "2 Videos",
            cat_colorsound_title: "Color & Sound",
            cat_colorsound_desc: "Improving the final look and feel of each video with professional colors, clean audio, music, and effects.",
            cat_colorsound_count: "2 Videos",
            back_btn: "Back",
            proj1_title: "Instagram Reel for a Fitness Coach",
            proj1_desc: "A fast-paced reel utilizing colored captions and dynamic sound design to maximize watch time and engagement.",
            proj2_title: "Cinematic Tour of a Luxury Villa",
            proj2_desc: "Cinematic editing of a property tour featuring warm color grades and smooth gimbal stabilization reflecting premium quality.",
            proj3_title: "App Launch Promo for a Delivery Platform",
            proj3_desc: "High-energy promo showing app interface features, operations walkthrough, and clean visual graphics.",
            proj4_title: "Facebook Video Ad for a Perfume Brand",
            proj4_desc: "Engaging commercial ad built on luxurious macro shots, custom color styling, and pacing synchronized to music.",
            proj5_title: "Malaysia Travel Vlog (15 min)",
            proj5_desc: "Structuring long-form footage, managing flow, cutting gaps, adding sound elements, and color treating landscape footage.",
            proj6_title: "Color Grading & Sound Master for a Short Film",
            proj6_desc: "Matching multi-camera footage color palettes and designing clear speech audio and ambient environment soundscapes.",
            proj7_title: "Tech Podcast Reel for a Content Creator",
            proj7_desc: "Editing a short podcast clip with B-roll insertion and dynamic zooms synced to the speaker's tone.",
            proj8_title: "Interior Tour of a Modern Madinaty Apartment",
            proj8_desc: "Editing a fast-paced property walk-through for Instagram, highlighting natural light and modern decor elements.",
            proj9_title: "Promotional Video for an Upscale Coffee Shop",
            proj9_desc: "Crafting a brand promo using slow-motion coffee preparation shots to emphasize the shop's warm and premium ambiance.",
            proj10_title: "Promo Video for a Youth Clothing Brand",
            proj10_desc: "Action-cut promotional ad featuring trendy summer wear edits, smooth text motion, and heavy music pacing.",
            proj11_title: "Software Engineering Explained Simply",
            proj11_desc: "Editing a long-form tutorial by removing filler words, implementing clear screen captures, and adding side annotations.",
            proj12_title: "Sound Treatment for a Cinematic Action Sequence",
            proj12_desc: "Foley sound design and audio mastering for an action scene, blending background music with crisp hitting effects.",
            proj_btn_watch: "Watch Video",
            course_badge: "🎓 Courses Platform",
            course_title: "My Courses",
            course_desc: "Learn the secrets of professional video editing, color grading, and sound design to start your career.",
            course1_title: "Complete Video Editing Guide in Premiere Pro",
            course1_desc: "Learn the fundamentals of professional video editing, cutting, audio adjustment, and dynamic pacing.",
            course2_title: "Secrets of Color Grading in DaVinci Resolve",
            course2_desc: "Master footage color grading, lighting correction, and making your videos look cinematic.",
            course3_title: "Short-Form Video Editing (Reels & TikTok)",
            course3_desc: "Learn how to create viral short-form videos with engaging sound effects and visual treatments.",
            enroll_btn: "Enroll Now",
            contact_modal_title: "📬 Contact Me",
            contact_modal_subtitle: "I would be happy to receive your message, I will respond as soon as possible.",
            contact_label_name: "Name",
            contact_placeholder_name: "Enter your name",
            contact_label_email: "Email",
            contact_placeholder_email: "name@example.com",
            contact_label_message: "Message",
            contact_placeholder_message: "Type your message details here...",
            contact_submit_btn: "Send Message",
            footer_text: "© 2026 Abdo Oweis. All rights reserved."
        }
    };

    // Current language tracking ('ar' by default)
    let currentLang = 'ar';
    // Active sub-page category tracker (null when not in detail view)
    let activeDetailCategory = null;

    // --- Elements ---
    const navItems = document.querySelectorAll('.nav-item');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    const sections = document.querySelectorAll('.content-section');
    const categoryCards = document.querySelectorAll('.category-card');
    const projectCards = document.querySelectorAll('.project-card');
    const themeToggleBtn = document.getElementById('themeToggle');
    const body = document.body;

    // Contact Modal Elements
    const contactModal = document.getElementById('contactModal');
    const openContactBtn = document.getElementById('openContactBtn');
    const closeContactBtn = document.getElementById('closeContactBtn');

    // Mobile Menu Elements
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const mobileMenuOverlay = document.getElementById('mobileMenuOverlay');
    const closeMobileMenu = document.getElementById('closeMobileMenu');

    // Language buttons
    const langToggleBtn = document.getElementById('langToggleBtn');
    const mobileLangToggleBtn = document.getElementById('mobileLangToggleBtn');

    // Portfolio View containers
    const portfolioMainView = document.getElementById('portfolioMainView');
    const portfolioDetailView = document.getElementById('portfolioDetailView');
    const backToPortfolioBtn = document.getElementById('backToPortfolioBtn');

    // --- Tab Switching Logic ---
    function switchSection(targetId) {
        sections.forEach(section => {
            section.classList.remove('active');
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            const dot = item.querySelector('.dot-indicator');
            if (dot) dot.remove();
        });

        mobileNavItems.forEach(item => {
            item.classList.remove('active');
        });

        const targetSection = document.getElementById(targetId);
        if (targetSection) {
            targetSection.classList.add('active');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (typeof initScrollReveal === 'function') {
                initScrollReveal(targetSection);
            }
        }

        navItems.forEach(item => {
            if (item.getAttribute('data-target') === targetId) {
                item.classList.add('active');

                if (!item.classList.contains('nav-courses-btn')) {
                    const dot = document.createElement('span');
                    dot.className = 'dot-indicator';
                    item.insertBefore(dot, item.firstChild);
                }
            }
        });

        mobileNavItems.forEach(item => {
            if (item.getAttribute('data-target') === targetId) {
                item.classList.add('active');
            }
        });

        // Reset portfolio back to main category grid if switching to portfolio section
        if (targetId === 'portfolio') {
            activeDetailCategory = null;
            portfolioDetailView.classList.add('hidden');
            portfolioMainView.classList.remove('hidden');
        }

        mobileMenuOverlay.classList.remove('active');
    }

    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('data-target');
            switchSection(targetId);
        });
    });

    mobileNavItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = item.getAttribute('data-target');
            switchSection(targetId);
        });
    });

    window.switchSection = switchSection;


    // --- Portfolio Category Detail Navigation ---
    categoryCards.forEach(card => {
        card.addEventListener('click', () => {
            const category = card.getAttribute('data-category');
            activeDetailCategory = category;

            // Populate detail view info
            updateDetailHeader(category);

            // Filter projects to show only selected category with staggered entrance
            let staggerIndex = 0;
            projectCards.forEach(project => {
                const projectCat = project.getAttribute('data-cat');
                if (projectCat === category) {
                    project.style.display = 'flex';
                    project.classList.remove('revealed');
                    project.style.transitionDelay = `${staggerIndex * 0.1}s`;
                    if (typeof revealObserver !== 'undefined') {
                        revealObserver.observe(project);
                    }
                    staggerIndex++;
                } else {
                    project.style.display = 'none';
                    project.classList.remove('revealed');
                    project.style.transitionDelay = '';
                    if (typeof revealObserver !== 'undefined') {
                        revealObserver.unobserve(project);
                    }
                }
            });

            // Toggle view panels
            portfolioMainView.classList.add('hidden');
            portfolioDetailView.classList.remove('hidden');

            // Smooth scroll to top of portfolio container
            document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
        });
    });

    // Back button inside detail view
    backToPortfolioBtn.addEventListener('click', (e) => {
        e.preventDefault();
        activeDetailCategory = null;

        portfolioDetailView.classList.add('hidden');
        portfolioMainView.classList.remove('hidden');

        // Re-animate the main portfolio view elements
        if (typeof initScrollReveal === 'function') {
            initScrollReveal(portfolioMainView);
        }

        document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth' });
    });

    // Helper to update Detail Category Header texts/icon
    function updateDetailHeader(category) {
        if (!category) return;

        const titleText = translations[currentLang][`cat_${category}_title`] || category;
        const countText = translations[currentLang][`cat_${category}_count`] || '';

        document.getElementById('detailCatTitle').innerText = titleText;
        document.getElementById('detailCatCount').innerText = countText;

        // Fetch icon from category card and copy it to header
        const matchingCard = document.querySelector(`.category-card[data-category="${category}"]`);
        if (matchingCard) {
            const iconHtml = matchingCard.querySelector('.category-icon-wrapper').innerHTML;
            const detailIconBox = document.getElementById('detailCatIcon');
            detailIconBox.innerHTML = iconHtml;

            // Set matching icon background colors
            const iconWrapper = matchingCard.querySelector('.category-icon-wrapper');
            detailIconBox.className = 'detail-cat-icon-box'; // reset
            if (iconWrapper.classList.contains('purple-gradient-icon')) {
                detailIconBox.style.background = 'linear-gradient(135deg, #8b5cf6, #d946ef)';
                detailIconBox.style.boxShadow = '0 8px 25px rgba(139, 92, 246, 0.2)';
            } else if (iconWrapper.classList.contains('blue-gradient-icon')) {
                detailIconBox.style.background = 'linear-gradient(135deg, #3b82f6, #06b6d4)';
                detailIconBox.style.boxShadow = '0 8px 25px rgba(59, 130, 246, 0.2)';
            } else if (iconWrapper.classList.contains('green-gradient-icon')) {
                detailIconBox.style.background = 'linear-gradient(135deg, #10b981, #3b82f6)';
                detailIconBox.style.boxShadow = '0 8px 25px rgba(16, 185, 129, 0.2)';
            }
        }
    }


    // --- Translation Logic ---
    function updateLanguage(lang) {
        currentLang = lang;
        const root = document.documentElement;

        // 1. Flip document lang & dir attributes
        if (lang === 'ar') {
            root.setAttribute('lang', 'ar');
            root.setAttribute('dir', 'rtl');
            body.classList.remove('ltr');
        } else {
            root.setAttribute('lang', 'en');
            root.setAttribute('dir', 'ltr');
            body.classList.add('ltr');
        }

        // 2. Loop through translatable text fields
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = translations[lang][key];
            if (translation) {
                if (translation.includes('<') && translation.includes('>')) {
                    element.innerHTML = translation;
                } else {
                    const icon = element.querySelector('i');
                    if (icon) {
                        element.innerHTML = '';
                        element.appendChild(icon);
                        element.appendChild(document.createTextNode(' ' + translation));
                    } else {
                        element.innerText = translation;
                    }
                }
            }
        });

        // 3. Loop through placeholder attributes
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const key = element.getAttribute('data-i18n-placeholder');
            const translation = translations[lang][key];
            if (translation) {
                element.setAttribute('placeholder', translation);
            }
        });

        // 4. Update Category Detail view dynamically if active
        if (activeDetailCategory) {
            updateDetailHeader(activeDetailCategory);
        }

        // 5. Update translation button texts to show alternative language
        const altLangText = lang === 'ar' ? 'EN' : 'AR';
        langToggleBtn.innerHTML = `<i class="fa-solid fa-globe"></i> ${altLangText}`;
        mobileLangToggleBtn.innerHTML = `<i class="fa-solid fa-globe"></i> ${altLangText}`;

        // Re-align nav indicator dot if active is changed
        const activeNav = document.querySelector('.nav-item.active');
        if (activeNav && !activeNav.classList.contains('nav-courses-btn')) {
            const dot = activeNav.querySelector('.dot-indicator');
            if (!dot) {
                const newDot = document.createElement('span');
                newDot.className = 'dot-indicator';
                activeNav.insertBefore(newDot, activeNav.firstChild);
            }
        }
    }

    // Toggle language trigger
    function toggleLanguage() {
        const targetLang = currentLang === 'ar' ? 'en' : 'ar';
        updateLanguage(targetLang);
    }

    langToggleBtn.addEventListener('click', toggleLanguage);
    mobileLangToggleBtn.addEventListener('click', toggleLanguage);


    // --- Theme Toggle Logic ---
    themeToggleBtn.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            themeToggleBtn.innerHTML = '<i class="fa-regular fa-sun"></i>';
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            themeToggleBtn.innerHTML = '<i class="fa-regular fa-moon"></i>';
        }
    });


    // --- Contact Modal Open/Close ---
    if (openContactBtn && contactModal) {
        openContactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            contactModal.classList.add('active');
        });
    }

    if (closeContactBtn && contactModal) {
        closeContactBtn.addEventListener('click', () => {
            contactModal.classList.remove('active');
        });
    }

    if (contactModal) {
        contactModal.addEventListener('click', (e) => {
            if (e.target === contactModal) {
                contactModal.classList.remove('active');
            }
        });
    }


    // --- Mobile Menu Toggle ---
    if (mobileMenuToggle && mobileMenuOverlay) {
        mobileMenuToggle.addEventListener('click', () => {
            mobileMenuOverlay.classList.add('active');
        });
    }

    if (closeMobileMenu && mobileMenuOverlay) {
        closeMobileMenu.addEventListener('click', () => {
            mobileMenuOverlay.classList.remove('active');
        });
    }

    if (mobileMenuOverlay) {
        mobileMenuOverlay.addEventListener('click', (e) => {
            if (e.target === mobileMenuOverlay) {
                mobileMenuOverlay.classList.remove('active');
            }
        });
    }

    // --- Scroll Reveal Animation Logic ---
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, {
        threshold: 0.05,
        rootMargin: '0px 0px -50px 0px'
    });

    function initScrollReveal(container = document) {
        const revealElements = container.querySelectorAll('.scroll-reveal');
        revealElements.forEach(el => {
            el.classList.remove('revealed');
            revealObserver.observe(el);
        });
    }

    // Run on initial load
    initScrollReveal();
});
