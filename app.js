document.addEventListener('DOMContentLoaded', () => {
    // --- Portfolio Projects Data ---
    const projectsData = [
        // Category 1: Reels (5 projects)
        {
            category: "reels",
            thumbnail: "assets/thumb_reels_1.png",
            title: {
                ar: "قطعة 1307 شركة اشبيلية للتطوير العقاري",
                en: "Plot 1307 Sevilla Real Estate Development"
            },
            desc: {
                ar: "فيديو ريلز احترافي يستعرض تفاصيل القطعة 1307 لمشاريع شركة اشبيلية للتطوير العقاري مع كابشنز مميزة ومؤثرات صوتية.",
                en: "Professional reel highlighting Plot 1307 for Sevilla Real Estate Development, featuring engaging captions and sound design."
            },
            url: "https://drive.google.com/file/d/1XcTyc0MtdEBP-UOqpY9mSVXXnLV7H_Pz/view?usp=drive_link",
            portrait: true
        },
        {
            category: "reels",
            thumbnail: "assets/thumb_reels_2.png",
            title: {
                ar: "فيديو الروضة والذهبية بمدينة السادات",
                en: "Al-Rawda & Al-Dahabeya in Sadat City"
            },
            desc: {
                ar: "ريلز سريع وجذاب لترويج أراضي ومشاريع الروضة والذهبية بمدينة السادات.",
                en: "A fast-paced and engaging reel promoting land and properties in Al-Rawda and Al-Dahabeya in Sadat City."
            },
            url: "https://drive.google.com/file/d/1CeAdxvjfgjVDZ0SnIEs2_1Esoomrnwlp/view?usp=drive_link",
            portrait: true
        },
        {
            category: "reels",
            title: {
                ar: "قطعة 60 شركة اشبيلية للتطوير العقاري",
                en: "Plot 60 Sevilla Real Estate Development"
            },
            desc: {
                ar: "مونتاج ريلز متميز لشركة اشبيلية للتطوير العقاري يستعرض تفاصيل قطعة الأرض رقم 60.",
                en: "Premium reel editing for Sevilla Real Estate Development showcasing details of land plot number 60."
            },
            url: "https://drive.google.com/file/d/15vFTtRNT6s8IXz8lfxawYuhNb6V6IH8U/view?usp=drive_link",
            portrait: true
        },
        {
            category: "reels",
            title: {
                ar: "كايرو مول بمدينة السادات",
                en: "Cairo Mall in Sadat City"
            },
            desc: {
                ar: "ريلز تسويقي مبتكر يعرض الخدمات والمحلات التجارية المتاحة في كايرو مول بمدينة السادات.",
                en: "Innovative marketing reel highlighting services and shops at Cairo Mall, Sadat City."
            },
            url: "https://drive.google.com/file/d/1KqPswNFMYr26oYK9zDu3hG3CYero0Ptm/view?usp=drive_link",
            portrait: true
        },
        {
            category: "reels",
            title: {
                ar: "مزايا مول بمدينة السادات",
                en: "Mazaya Mall in Sadat City"
            },
            desc: {
                ar: "مونتاج ريلز ديناميكي وتصميم صوتي مميز يعكس روعة مزايا مول بمدينة السادات.",
                en: "Dynamic reel editing and premium sound design capturing the magnificence of Mazaya Mall in Sadat City."
            },
            url: "https://drive.google.com/file/d/181PvG025or-PEm1kUGxCJ1YOcFPgqFby/view?usp=drive_link",
            portrait: true
        },
        // Category 2: Real Estate (11 projects)
        {
            category: "realestate",
            title: {
                ar: "اعلان كامل لشركة بوابة الصفوة السعودية",
                en: "Full Ad for Bawabat Al-Safwa - Saudi Arabia"
            },
            desc: {
                ar: "مونتاج إعلاني متكامل لشركة بوابة الصفوة العقارية بالسعودية يعرض مشاريعها الفاخرة بأسلوب سينمائي.",
                en: "Full commercial production for Bawabat Al-Safwa Real Estate in Saudi Arabia, showcasing luxury developments."
            },
            url: "https://drive.google.com/file/d/1Enue0mOc9yvUbqHQxTuK75VsEhtrzFTf/view?usp=drive_link"
        },
        {
            category: "realestate",
            title: {
                ar: "فندق راقي بالسعودية بالقرب من الحرم المكي",
                en: "Luxury Hotel in KSA Near Al-Haram"
            },
            desc: {
                ar: "جولة فيديو سينمائية لفندق راقي بالقرب من الحرم المكي الشريف، مع إبراز الفخامة وجمال التصاميم.",
                en: "Cinematic walkthrough of a high-end hotel near the Holy Mosque (Al-Haram) in Makkah, highlighting architectural luxury."
            },
            url: "https://drive.google.com/file/d/1JrVfuU6tp5DWghkfKWoq5CRLKGZ79mn8/view?usp=drive_link"
        },
        {
            category: "realestate",
            title: {
                ar: "مشروع المالية السعودي وتم عرضه علي وزير المالية السعودي",
                en: "Saudi Finance Project (Presented to Minister)"
            },
            desc: {
                ar: "مونتاج فيديو تعريفي احترافي لمشروع وزارة المالية السعودية، والذي تم عرضه رسميًا على وزير المالية السعودي.",
                en: "High-level corporate video production for the Saudi Finance project, officially presented to the Saudi Minister of Finance."
            },
            url: "https://drive.google.com/file/d/1POe4RraVDWGnsQPWqFd4L4i0XKFmn-GK/view?usp=drive_link"
        },
        {
            category: "realestate",
            thumbnail: "assets/thumb_realestate_1.png",
            title: {
                ar: "فيديو ply لشقة بمدينة العاشر من رمضان",
                en: "PLY Apartment Video in 10th of Ramadan"
            },
            desc: {
                ar: "استعراض شقة PLY بمدينة العاشر من رمضان، مع مونتاج سريع وتأثيرات بصرية ممتازة.",
                en: "Showcase of a PLY apartment in the 10th of Ramadan City, featuring fast cuts and visual enhancements."
            },
            url: "https://www.tiktok.com/@geedoo26"
        },
        {
            category: "realestate",
            thumbnail: "assets/thumb_realestate_2.png",
            title: {
                ar: "قطعة ارض بالقريات بالسعودية",
                en: "Land Plot in Al-Qurayyat - Saudi Arabia"
            },
            desc: {
                ar: "فيديو ترويجي لقطعة أرض تجارية واستثمارية مميزة في القريات بالمملكة العربية السعودية.",
                en: "Promotional video highlighting a prime investment land plot in Al-Qurayyat, Saudi Arabia."
            },
            url: "https://www.tiktok.com/@geedoo26"
        },
        {
            category: "realestate",
            thumbnail: "assets/thumb_realestate_3.png",
            title: {
                ar: "مشروع ريفانا ابحر فلل سكنية بالسعودية",
                en: "Rivana Obhur Residential Villas - Saudi Arabia"
            },
            desc: {
                ar: "مونتاج سينمائي يستعرض مشروع فلل ريفانا أبحر السكنية الفاخرة بمدينة جدة بالسعودية.",
                en: "Cinematic editing showcasing the luxury Rivana Obhur residential villas project in Jeddah, Saudi Arabia."
            },
            url: "https://www.tiktok.com/@geedoo26"
        },
        {
            category: "realestate",
            thumbnail: "assets/thumb_realestate_1.png",
            title: {
                ar: "فيلل مساكن الرؤية العقارية بالرياض",
                en: "Masaken Al-Roya Villas - Riyadh"
            },
            desc: {
                ar: "جولة مميزة داخل فلل مساكن الرؤية العقارية في الرياض تظهر جمال الديكورات واستغلال المساحات.",
                en: "A premium tour of Masaken Al-Roya villas in Riyadh, highlighting beautiful interior design and spatial layouts."
            },
            url: "https://www.tiktok.com/@geedoo26"
        },
        {
            category: "realestate",
            thumbnail: "assets/thumb_realestate_2.png",
            title: {
                ar: "فيلا الباحة بجبل البريدة بالسعودية",
                en: "Al-Baha Villa at Mount Al-Buraydah - KSA"
            },
            desc: {
                ar: "استعراض سينمائي خلاب لفيلا فاخرة في الباحة بجبل البريدة، بلقطات طبيعية وانتقالات رائعة.",
                en: "Stunning cinematic presentation of a luxury villa in Al-Baha at Mount Al-Buraydah with breathtaking scenic views."
            },
            url: "https://www.tiktok.com/@geedoo26"
        },
        {
            category: "realestate",
            thumbnail: "assets/thumb_realestate_3.png",
            title: {
                ar: "فيلل سكنية لشركة محافظ الرؤي العقارية بالسعودية",
                en: "Mohafeth Al-Roya Residential Villas - KSA"
            },
            desc: {
                ar: "مونتاج ترويجي لسلسلة الفلل السكنية الفخمة التابعة لشركة محافظ الرؤي العقارية.",
                en: "Marketing video showcase for the high-end residential villas portfolio of Mohafeth Al-Roya Real Estate in Saudi Arabia."
            },
            url: "https://www.tiktok.com/@geedoo26"
        },
        {
            category: "realestate",
            thumbnail: "assets/thumb_realestate_1.png",
            title: {
                ar: "بيت في المجاورة 2 بالعاشر من رمضان",
                en: "House in Neighborhood 2 - 10th of Ramadan"
            },
            desc: {
                ar: "جولة تفصيلية داخل عقار سكني متميز بالمجاورة الثانية في مدينة العاشر من رمضان.",
                en: "In-depth tour of a prime residential property in Neighborhood 2, 10th of Ramadan City."
            },
            url: "https://www.tiktok.com/@geedoo26"
        },
        {
            category: "realestate",
            title: {
                ar: "شقة للبيع بالعاشر من رمضان",
                en: "Apartment for Sale in 10th of Ramadan City"
            },
            desc: {
                ar: "إعلان تسويقي لعرض شقة سكنية معروضة للبيع بموقع مميز وتفاصيل كاملة بالعاشر من رمضان.",
                en: "Marketing video for a residential apartment for sale in a prime location in 10th of Ramadan City."
            },
            url: "https://drive.google.com/file/d/168zzqvakSEctgz3Y_dPacHkUS3ZdhOfg/view?usp=drive_link"
        },
        // Category 3: Promos (7 projects)
        {
            category: "promos",
            thumbnail: "assets/thumb_promos_2.png",
            title: {
                ar: "برومو لشركة جيلان الهندسية في السعودية",
                en: "Jeelan Engineering Promo - Saudi Arabia"
            },
            desc: {
                ar: "برومو حماسي لشركة جيلان الهندسية بالسعودية يستعرض أعمالها الإنشائية وتجهيزاتها الكبرى.",
                en: "Energetic corporate promo showcasing engineering and construction works of Jeelan Engineering in Saudi Arabia."
            },
            url: "https://drive.google.com/file/d/1bSS9QYyk_B0obWsoKjU9BmPJV92quUIL/view?usp=drive_link"
        },
        {
            category: "promos",
            thumbnail: "assets/thumb_promos_3.png",
            title: {
                ar: "برومو مشاريع شركة اشبيلية للتطوير العقاري بمدينة السادات",
                en: "Sevilla Real Estate Promo - Sadat City"
            },
            desc: {
                ar: "برومو تسويقي متكامل لمشاريع شركة اشبيلية للتطوير العقاري في مدينة السادات لإبراز تطور الإنشاءات.",
                en: "Complete marketing promotional video highlighting Sevilla Real Estate construction developments in Sadat City."
            },
            url: "https://drive.google.com/file/d/1x0CR6TeIhUsvXHSQyj4GVVN61ISJ7AuA/view?usp=drive_link"
        },
        {
            category: "promos",
            title: {
                ar: "برومو مشاريع شركة قمم اعمار بجمهورية مصر العربية",
                en: "Qimam Emaar Projects Promo - Egypt"
            },
            desc: {
                ar: "برومو احترافي يعرض المشاريع السكنية والإنشائية لشركة قمم إعمار في مصر.",
                en: "Professional promo highlighting the residential and construction projects of Qimam Emaar in Egypt."
            },
            url: "https://drive.google.com/file/d/1xwwwk7NksI48qgtc39zAsTi-HSmMZ_IC/view?usp=drive_link"
        },
        {
            category: "promos",
            thumbnail: "assets/thumb_promos_1.png",
            title: {
                ar: "برومو فندق العزيزية بالسعودية",
                en: "Al-Aziziyah Hotel Promo - Saudi Arabia"
            },
            desc: {
                ar: "برومو تعريفي لفندق العزيزية بالسعودية يبرز الخدمات الفندقية الراقية والغرف المتميزة.",
                en: "Promotional brand video showcasing the premium hotel services and rooms of Al-Aziziyah Hotel in Saudi Arabia."
            },
            url: "https://www.tiktok.com/@geedoo26"
        },
        {
            category: "promos",
            title: {
                ar: "برومو شركة معمار بالعاشر من رمضان",
                en: "Memaar Company Promo - 10th of Ramadan"
            },
            desc: {
                ar: "برومو تسويقي لشركة معمار للمقاولات والديكور في العاشر من رمضان يبرز تشطيباتها الفخمة.",
                en: "Marketing promo for Memaar Contracting & Decor in 10th of Ramadan City, showcasing high-end finishes."
            },
            url: "https://drive.google.com/file/d/1_fdJ0tllDXXhLKSw9vhAScQ91g98NwiD/view?usp=drive_link"
        },
        {
            category: "promos",
            title: {
                ar: "بيت بالحي 30",
                en: "House in District 30"
            },
            desc: {
                ar: "برومو تسويقي يعرض تفاصيل وجماليات بيت سكني بالحي الثلاثين بأسلوب مونتاج سينمائي مميز.",
                en: "Marketing promo highlighting the features and layout of a residential house in District 30."
            },
            url: "https://drive.google.com/file/d/1ahGV97ohFpnGmqIE0nwWHJA3xcd3jgeN/view?usp=drive_link"
        },
        {
            category: "promos",
            title: {
                ar: "برومو كامل لمحلات بالعاشر من رمضان",
                en: "Complete Promo for Shops in 10th of Ramadan"
            },
            desc: {
                ar: "برومو إعلاني متكامل لعرض المحلات التجارية والمساحات الاستثمارية المتاحة بالعاشر من رمضان.",
                en: "Comprehensive commercial promo showcasing available shops and retail spaces in 10th of Ramadan City."
            },
            url: "https://drive.google.com/file/d/1IsYELDDOcrB-vbueSBIuVbUByW96vBea/view?usp=drive_link"
        },
        // Category 4: Ads (2 projects)
        {
            category: "ads",
            thumbnail: "assets/thumb_ads_1.png",
            title: {
                ar: "اعلان لافتتاح مطعم فحمه",
                en: "Fahma Restaurant Opening Commercial"
            },
            desc: {
                ar: "إعلان سوشيال ميديا حماسي وجذاب لافتتاح مطعم فحمة، يعتمد على الإيقاع السريع والتلوين الشهي للوجبات.",
                en: "Dynamic social media opening ad for Fahma Restaurant, featuring fast pacing and delicious food presentation."
            },
            url: "https://web.facebook.com/reel/4428839557437492?_rdc=1&_rdr"
        },
        {
            category: "ads",
            title: {
                ar: "برومو افتتاح مطعم مشويات",
                en: "Grill Restaurant Opening Promo"
            },
            desc: {
                ar: "برومو إعلاني مميز لافتتاح مطعم مشويات جديد يعرض الأطباق الرئيسية وأجواء الافتتاح المبهجة.",
                en: "Spectacular opening promo for a new grill restaurant, highlighting signature dishes and festive vibes."
            },
            url: "https://drive.google.com/file/d/1nAwEvnFPUr_7kdebqbl-BDPLK2e99B62/view?usp=drivesdk"
        }
    ];

    // --- Translation Database ---
    const translations = {
        ar: {
            page_title: "عبدالمجيد عويس | معرض أعمال مونتاج الفيديو",
            logo_text: "عبدالمجيد عويس",
            nav_home: "الرئيسية",
            nav_about: "نبذة",
            nav_portfolio: "معرض الأعمال",
            nav_courses: "الكورسات",
            whatsapp_btn: "تواصل واتساب",
            hero_welcome: "مرحباً بك في موقعي 👋",
            hero_title_name: "أهلاً، أنا <span class=\"gradient-text\">عبدالمجيد عويس</span>",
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
            about_title_name: "عبدالمجيد عويس",
            about_subtitle: "تعرف على مسيرتي المهنية وشغفي في صناعة وتعديل الفيديوهات.",
            about_story_title: "قصتي وشغفي",
            about_story_desc_1: "أنا عبدالمجيد عويس، مونتير فيديو محترف بخبرة واسعة في تحويل المشاهد الخام إلى قصص مرئية جذابة ومؤثرة. أعمل على مساعدة الشركات، صناع المحتوى، والوكالات العقارية في زيادة تفاعل جمهورهم وتحقيق أهدافهم التسويقية من خلال فيديوهات احترافية سريعة الإيقاع وتصاميم صوتية مميزة.",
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
            cat_reels_title: "الريلزات",
            cat_reels_desc: "فيديوهات قصيرة سريعة وجذابة لمنصات إنستغرام، تيك توك، فيسبوك، ويوتيوب شورتس.",
            cat_realestate_title: "فيديوهات العقارات",
            cat_realestate_desc: "فيديوهات عقارية سينمائية، جولات داخلية، بروموهات للعقارات الفاخرة، وإعلانات السوشيال ميديا.",
            cat_promos_title: "بروموهات ترويجية",
            cat_promos_desc: "فيديوهات ترويجية احترافية للعلامات التجارية، المنتجات، الخدمات، والشركات.",
            cat_ads_title: "إعلانات سوشيال ميديا",
            cat_ads_desc: "فيديوهات عالية التأثير مصممة لجذب الانتباه وزيادة التفاعل والتحويلات.",
            back_btn: "رجوع",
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
            footer_text: "© 2026 عبدالمجيد عويس. جميع الحقوق محفوظة."
        },
        en: {
            page_title: "Abdo Owais | Video Editing Portfolio",
            logo_text: "Abdo Owais",
            nav_home: "Home",
            nav_about: "About",
            nav_portfolio: "Portfolio",
            nav_courses: "Courses",
            whatsapp_btn: "WhatsApp",
            hero_welcome: "Welcome to my website 👋",
            hero_title_name: "Hi, I am <span class=\"gradient-text\">Abdo Owais</span>",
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
            about_title_name: "Abdo Owais",
            about_subtitle: "Learn about my professional career and passion for video production and editing.",
            about_story_title: "My Story & Passion",
            about_story_desc_1: "I'm Abdo Owais, a professional video editor with extensive experience in transforming raw footage into engaging and impactful visual stories. I help businesses, creators, and real estate agencies boost audience engagement and reach their marketing goals through high-paced editing and premium sound design.",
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
            cat_realestate_title: "Real Estate Videos",
            cat_realestate_desc: "Cinematic property videos, walkthroughs, luxury real estate promos, and social media ads.",
            cat_promos_title: "Promo Videos",
            cat_promos_desc: "Professional promotional videos for brands, products, services, and businesses.",
            cat_ads_title: "Social Media Ads",
            cat_ads_desc: "High-impact videos designed to grab attention and increase engagement.",
            back_btn: "Back",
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
            footer_text: "© 2026 Abdo Owais. All rights reserved."
        }
    };

    // Calculate dynamic counts and inject them into translations
    const categoryCounts = { reels: 0, realestate: 0, promos: 0, ads: 0 };
    projectsData.forEach(p => {
        if (categoryCounts[p.category] !== undefined) {
            categoryCounts[p.category]++;
        }
    });

    translations.ar.cat_reels_count = `${categoryCounts.reels} ريلزات`;
    translations.ar.cat_realestate_count = `${categoryCounts.realestate} فيديو`;
    translations.ar.cat_promos_count = `${categoryCounts.promos} بروموهات`;
    translations.ar.cat_ads_count = `${categoryCounts.ads} فيديو`;

    translations.en.cat_reels_count = `${categoryCounts.reels} ${categoryCounts.reels === 1 ? 'Reel' : 'Reels'}`;
    translations.en.cat_realestate_count = `${categoryCounts.realestate} ${categoryCounts.realestate === 1 ? 'Video' : 'Videos'}`;
    translations.en.cat_promos_count = `${categoryCounts.promos} ${categoryCounts.promos === 1 ? 'Promo' : 'Promos'}`;
    translations.en.cat_ads_count = `${categoryCounts.ads} ${categoryCounts.ads === 1 ? 'Ad' : 'Ads'}`;

    // Current language tracking ('ar' by default)
    let currentLang = 'ar';
    // Active sub-page category tracker (null when not in detail view)
    let activeDetailCategory = null;

    // --- Elements ---
    const navItems = document.querySelectorAll('.nav-item');
    const mobileNavItems = document.querySelectorAll('.mobile-nav-item');
    const mobileBottomNavItems = document.querySelectorAll('.mobile-bottom-nav-item');
    const sections = document.querySelectorAll('.content-section');
    const categoryCards = document.querySelectorAll('.category-card');

    // --- Dynamic Projects Renderer ---
    const projectsGrid = document.getElementById('projectsGrid');

    function renderProjects() {
        if (!projectsGrid) return;
        projectsGrid.innerHTML = '';
        const placeholderClasses = ['design-img-1', 'web-img-1', 'design-img-2', 'video-img-1', 'web-img-2'];

        projectsData.forEach((project, idx) => {
            const card = document.createElement('div');
            card.className = 'project-card scroll-reveal reveal-fade-up';
            card.setAttribute('data-cat', project.category);
            
            if (project.thumbnail) {
                card.setAttribute('data-thumbnail', project.thumbnail);
            }
            if (project.portrait) {
                card.setAttribute('data-portrait', 'true');
            }

            const phClass = placeholderClasses[idx % placeholderClasses.length];

            const titleText = currentLang === 'ar' ? project.title.ar : project.title.en;
            const descText = currentLang === 'ar' ? project.desc.ar : project.desc.en;
            const tagText = translations[currentLang][`cat_${project.category}_title`] || '';
            const btnText = translations[currentLang]['proj_btn_watch'] || 'شاهد العمل';

            card.innerHTML = `
                <div class="project-img-wrapper">
                    <div class="project-placeholder-img ${phClass}">
                        <i class="fa-solid fa-play play-overlay-icon"></i>
                    </div>
                </div>
                <div class="project-info">
                    <span class="project-tag">${tagText}</span>
                    <h4 class="project-title">${titleText}</h4>
                    <p class="project-desc">${descText}</p>
                    <div class="project-links">
                        <a href="${project.url}" target="_blank" class="project-link-btn">
                            <i class="fa-solid fa-play"></i> <span>${btnText}</span>
                        </a>
                    </div>
                </div>
            `;

            projectsGrid.appendChild(card);
        });
    }

    // Render projects dynamically into projectsGrid on initial load
    renderProjects();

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
    function switchSection(targetId, updateHistory = true) {
        const targetSection = document.getElementById(targetId);
        if (targetSection && targetSection.classList.contains('active')) {
            // If already on work, reset it back to main grid
            if (targetId === 'work') {
                activeDetailCategory = null;
                if (portfolioDetailView && portfolioMainView) {
                    portfolioDetailView.classList.add('hidden');
                    portfolioMainView.classList.remove('hidden');
                    if (typeof initScrollReveal === 'function') {
                        initScrollReveal(portfolioMainView);
                    }
                }
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
            if (mobileMenuOverlay) {
                mobileMenuOverlay.classList.remove('active');
            }
            // Update URL hash
            if (updateHistory && window.location.hash !== '#' + targetId) {
                history.pushState({ type: 'section', target: targetId }, null, '#' + targetId);
            }
            return;
        }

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

        mobileBottomNavItems.forEach(item => {
            item.classList.remove('active');
        });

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

        mobileBottomNavItems.forEach(item => {
            if (item.getAttribute('data-target') === targetId) {
                item.classList.add('active');
            }
        });

        // Reset portfolio back to main category grid if switching to work section
        if (targetId === 'work') {
            activeDetailCategory = null;
            portfolioDetailView.classList.add('hidden');
            portfolioMainView.classList.remove('hidden');
        }

        // Update URL hash
        if (updateHistory && window.location.hash !== '#' + targetId) {
            history.pushState({ type: 'section', target: targetId }, null, '#' + targetId);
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

    mobileBottomNavItems.forEach(item => {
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

            // Push history state for detail view
            history.pushState({ type: 'detail', category: category }, '', window.location.hash);

            // Smooth scroll to top of work container
            document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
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

        // If the current history state is 'detail', pop it
        if (history.state && history.state.type === 'detail') {
            history.back();
        }

        document.getElementById('work').scrollIntoView({ behavior: 'smooth' });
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

        // Update dynamic project cards translation in-place
        if (projectsGrid) {
            const cards = projectsGrid.querySelectorAll('.project-card');
            cards.forEach((card, idx) => {
                const project = projectsData[idx];
                if (!project) return;

                const titleText = lang === 'ar' ? project.title.ar : project.title.en;
                const descText = lang === 'ar' ? project.desc.ar : project.desc.en;
                const tagText = translations[lang][`cat_${project.category}_title`] || '';
                const btnText = translations[lang]['proj_btn_watch'] || 'شاهد العمل';

                const tagEl = card.querySelector('.project-tag');
                if (tagEl) tagEl.innerText = tagText;

                const titleEl = card.querySelector('.project-title');
                if (titleEl) titleEl.innerText = titleText;

                const descEl = card.querySelector('.project-desc');
                if (descEl) descEl.innerText = descText;

                const btnTextEl = card.querySelector('.project-link-btn span');
                if (btnTextEl) btnTextEl.innerText = btnText;
            });
        }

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

    // --- Video Modal Logic ---
    const videoModal = document.getElementById('videoModal');
    const videoIframe = document.getElementById('videoIframe');
    const closeVideoModal = document.getElementById('closeVideoModalBtn');

    if (videoModal && videoIframe) {
        document.querySelectorAll('.project-card').forEach(card => {
            const watchLink = card.querySelector('.project-link-btn');
            const imgWrapper = card.querySelector('.project-img-wrapper');
            
            if (watchLink) {
                const url = watchLink.getAttribute('href');
                
                // If it is a Google Drive link, load in iframe modal
                if (url && url.includes('drive.google.com')) {
                    let videoId = '';
                    const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/);
                    if (match && match[1]) {
                        videoId = match[1];
                    }
                    
                    if (videoId) {
                        const embedUrl = `https://drive.google.com/file/d/${videoId}/preview`;
                        
                        const playHandler = (e) => {
                            e.preventDefault();
                            e.stopPropagation();

                            // Check if portrait
                            const isPortrait = card.getAttribute('data-portrait') === 'true' || card.getAttribute('data-cat') === 'reels';
                            if (isPortrait) {
                                videoModal.classList.add('modal-vertical');
                            } else {
                                videoModal.classList.remove('modal-vertical');
                            }

                            videoIframe.src = embedUrl;
                            videoModal.classList.add('active');

                            // Push history state for video modal
                            history.pushState({ type: 'video' }, '', window.location.hash);
                        };

                        if (imgWrapper) imgWrapper.addEventListener('click', playHandler);
                        watchLink.addEventListener('click', playHandler);
                    }
                } else if (url && (url.includes('tiktok.com') || url.includes('facebook.com') || url.includes('facebook.co') || url.includes('fb.watch'))) {
                    // Check if it is a specific embeddable video link
                    let isEmbeddable = false;
                    let embedUrl = '';

                    if (url.includes('tiktok.com') && url.includes('/video/')) {
                        const match = url.match(/\/video\/([0-9]+)/);
                        if (match && match[1]) {
                            const videoId = match[1];
                            embedUrl = `https://www.tiktok.com/embed/v2/${videoId}`;
                            isEmbeddable = true;
                        }
                    } else if (url.includes('facebook.com') || url.includes('facebook.co') || url.includes('fb.watch')) {
                        const isProfile = url.includes('/profile.php') || (!url.includes('/videos/') && !url.includes('/watch') && !url.includes('/posts/') && !url.includes('fb.watch'));
                        if (!isProfile) {
                            embedUrl = `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=0`;
                            isEmbeddable = true;
                        }
                    }

                    if (isEmbeddable && embedUrl) {
                        const playHandler = (e) => {
                            e.preventDefault();
                            e.stopPropagation();

                            // Set portrait/landscape modal sizes
                            const isPortrait = card.getAttribute('data-portrait') === 'true' || card.getAttribute('data-cat') === 'reels';
                            if (isPortrait) {
                                videoModal.classList.add('modal-vertical');
                            } else {
                                videoModal.classList.remove('modal-vertical');
                            }

                            videoIframe.src = embedUrl;
                            videoModal.classList.add('active');

                            // Push history state
                            history.pushState({ type: 'video' }, '', window.location.hash);
                        };

                        if (imgWrapper) imgWrapper.addEventListener('click', playHandler);
                        watchLink.addEventListener('click', playHandler);
                    } else {
                        // Fallback for profile links: open in new tab
                        const clickHandler = (e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.open(url, '_blank');
                        };
                        if (imgWrapper) imgWrapper.addEventListener('click', clickHandler);
                        watchLink.addEventListener('click', clickHandler);
                    }
                }
            }
        });

        if (closeVideoModal) {
            closeVideoModal.addEventListener('click', () => {
                videoModal.classList.remove('active');
                videoModal.classList.remove('modal-vertical');
                videoIframe.src = '';

                // Pop the video state if manual close was clicked
                if (history.state && history.state.type === 'video') {
                    history.back();
                }
            });
        }

        videoModal.addEventListener('click', (e) => {
            if (e.target === videoModal) {
                videoModal.classList.remove('active');
                videoModal.classList.remove('modal-vertical');
                videoIframe.src = '';

                // Pop the video state if manual close was clicked
                if (history.state && history.state.type === 'video') {
                    history.back();
                }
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

    // --- Project Video Thumbnails Initialization ---
    function initProjectThumbnails() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach(card => {
            const placeholderImg = card.querySelector('.project-placeholder-img');
            if (!placeholderImg) return;

            // 1. Check if card has custom data-thumbnail
            const customThumb = card.getAttribute('data-thumbnail');
            if (customThumb) {
                placeholderImg.style.backgroundImage = `url('${customThumb}')`;
                return;
            }

            // 2. Otherwise, check for Google Drive link in watch button
            const watchLink = card.querySelector('.project-link-btn');
            if (watchLink) {
                const url = watchLink.getAttribute('href');
                if (url && url.includes('drive.google.com')) {
                    // Extract Google Drive ID
                    const match = url.match(/\/file\/d\/([a-zA-Z0-9_-]+)/) || url.match(/\/d\/([a-zA-Z0-9_-]+)/);
                    if (match && match[1]) {
                        const fileId = match[1];
                        // Use Google Drive thumbnail endpoint
                        placeholderImg.style.backgroundImage = `url('https://drive.google.com/thumbnail?id=${fileId}&sz=w600')`;
                    }
                }
            }
        });
    }

    // --- Header Scroll Shrink Effect ---
    window.addEventListener('scroll', () => {
        const header = document.querySelector('.main-header');
        if (header) {
            if (window.scrollY > 50) {
                header.classList.add('header-scrolled');
            } else {
                header.classList.remove('header-scrolled');
            }
        }
    });

    // Run on initial load
    updateLanguage(currentLang);
    initProjectThumbnails();
    initScrollReveal();

    // Setup initial history state
    const initialHash = window.location.hash.substring(1) || 'work';
    history.replaceState({ type: 'section', target: initialHash }, '', window.location.hash || '#work');

    // Handle initial URL hash or load default 'work'
    const hash = window.location.hash.substring(1);
    const validSections = ['home', 'about', 'work'];
    if (hash && validSections.includes(hash)) {
        switchSection(hash, false);
    } else {
        switchSection('work', false);
    }

    // --- Popstate History Navigation Listener ---
    window.addEventListener('popstate', (e) => {
        const state = e.state;
        
        // 1. Close video modal if active and the new state is not a video
        const isVideoState = state && state.type === 'video';
        if (!isVideoState && videoModal && videoModal.classList.contains('active')) {
            videoModal.classList.remove('active');
            videoModal.classList.remove('modal-vertical');
            if (videoIframe) videoIframe.src = '';
        }

        // 2. Handle popped state
        if (state) {
            if (state.type === 'video') {
                // If it is video state, it will usually be active, otherwise just let it be
            } else if (state.type === 'detail') {
                // Show category detail view
                activeDetailCategory = state.category;
                updateDetailHeader(state.category);
                
                let staggerIndex = 0;
                projectCards.forEach(project => {
                    const projectCat = project.getAttribute('data-cat');
                    if (projectCat === state.category) {
                        project.style.display = 'flex';
                        project.classList.add('revealed');
                    } else {
                        project.style.display = 'none';
                        project.classList.remove('revealed');
                    }
                });

                portfolioMainView.classList.add('hidden');
                portfolioDetailView.classList.remove('hidden');
            } else if (state.type === 'section') {
                // Hide detail view and switch to section
                activeDetailCategory = null;
                if (portfolioDetailView) portfolioDetailView.classList.add('hidden');
                if (portfolioMainView) portfolioMainView.classList.remove('hidden');
                switchSection(state.target, false);
            }
        } else {
            // Default fallback
            activeDetailCategory = null;
            if (portfolioDetailView) portfolioDetailView.classList.add('hidden');
            if (portfolioMainView) portfolioMainView.classList.remove('hidden');
            
            const currentHash = window.location.hash.substring(1);
            if (currentHash && validSections.includes(currentHash)) {
                switchSection(currentHash, false);
            } else {
                switchSection('work', false);
            }
        }
    });
});
