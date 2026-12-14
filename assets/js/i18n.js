/**
 * ANTHRA - Multilanguage Support (MK / SQ / EN)
 * Handles static UI translations, structured dynamic content, and language persistence.
 */
(function () {
  const SUPPORTED_LANGS = ['mk', 'sq', 'en'];
  const STORAGE_KEY = 'anthra_lang';

  const translations = {
    mk: {
      meta_title: 'ANTHRA | Твој простор. Наша експертиза. - Премиум реновации, керамика, гипс картон и винил подови',
      meta_desc: 'ANTHRA - Врвна градежна изведба: нови кровови и комплетна реконструкција на секаков вид кровни конструкции, керамика од голем формат, спуштени тавани и гипс картон со LED осветлување, водоотпорни винил (LVT/SPC) подови и комплетно реновирање.',

      // Nav
      nav_process: 'Фази на изведба',
      nav_before_after: 'Пред / Потоа',
      nav_services: 'Услуги',
      nav_gallery: 'Галерија',
      nav_why_us: 'Зошто ANTHRA',
      nav_cta: 'Закажи увид',
      mobile_nav_before_after: 'Пред / Потоа Сплит',
      mobile_nav_services: 'Услуги & Винил Подови',
      mobile_nav_gallery: 'Галерија Проекти',

      // Hero
      hero_slogan: 'ТВОЈ ПРОСТОР. НАША ЕКСПЕРТИЗА.',
      hero_title_html: 'Премиум градежна изведба со <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#E5252A]">ласерска прецизност</span>.',
      hero_subtitle_html: 'Специјализирани за <strong class="text-white font-semibold">изведба на нови кровови &amp; комплетна реконструкција на секаков вид кровни конструкции</strong>, голем формат <strong class="text-white font-semibold">керамика</strong>, спуштени тавани со <strong class="text-white font-semibold">гипс картон &amp; скриено LED светло</strong>, и водоотпорни <strong class="text-white font-semibold">винил (SPC/LVT) подови</strong>.',
      hero_badge1_label: 'Прецизност',
      hero_badge1_val: '45° Герунг споеви',
      hero_badge2_label: '100% Отпорност',
      hero_badge2_val: 'SPC Винил подови',
      hero_badge3_label: 'Гаранција',
      hero_badge3_val: 'Договорен рок',
      hero_cta_primary: 'Закажи увид на терен',
      hero_cta_secondary: 'Погледни изработени објекти',
      hero_card_certified: 'СЕРТИФИЦИРАНО',
      hero_card_caption_html: '<span class="text-[#E5252A] font-bold">● КОМПЛЕТНА РЕНОВАЦИЈА:</span> Спуштен гипс таван со LED, паркет и винил подна изведба',
      hero_stat1: 'Објекти завршени',
      hero_stat2: 'Ласерска толеранција',
      hero_stat3: 'Договорна гаранција',
      hero_specialties: 'Специјалности:',

      // Process
      process_badge: 'Фази на изведба (Чекор по чекор)',
      process_title: 'Како го трансформираме вашиот простор?',
      process_subtitle: 'Кликнете на фазите подолу за да го видите текот на вистинската изведба: од стручен увид и ласерско мерење, до финално предаден простор.',
      stage_tab_1: '1. Увид & Демонтажа',
      stage_tab_2: '2. Гипс & LED Тавани',
      stage_tab_3: '3. Винил & Керамика',
      stage_tab_4: '4. Финален Луксуз',
      vis_house_label: 'Објект: Семејна Куќа (4 Простории)',
      vis_hover_hint: '• Помини за зголемување',
      vis_expand_hint: '(Зголемен приказ)',
      vis_collapse_btn: '2x2 мрежа',
      stage_standards_heading: 'Стандарди на ANTHRA изведба:',
      stage_cta: 'Закажи увид за вашиот простор',

      // Before / After
      ba_badge: 'Вистински Резултати',
      ba_title: 'Интерактивна споредба: Пред и Потоа',
      ba_subtitle: 'Повлечете го црвениот слајдер лево и десно за да ја видите трансформацијата од сурова руина до совршена изведба. Изберете просторија со копчињата или стрелките.',
      ba_tab_0: 'Бања & Керамика',
      ba_tab_1: 'Дневна Соба',
      ba_tab_2: 'Кујна & Остров',
      ba_tab_3: 'Спална & Под',
      ba_real_work: '100% Вистинска изведба',
      ba_after_label: 'ПОТОА',
      ba_before_label: 'ПРЕД',
      ba_prev_short: 'Претходна',
      ba_next_short: 'Следна',

      // Services
      services_badge: 'Специјалности & Изведба',
      services_title: 'Што работиме најдобро',
      pillars_badge: 'Официјален ANTHRA Стандард',
      pillars_title: '7 Специјализирани фази на изведба',
      pillars_desc: 'Секој симбол во нашето лого претставува специјализирана градежна изведба со прецизен мајсторски стандард:',
      pillars_list_title: 'Го работиме следното:',
      pillars_bullet_1: 'Изведба на нови кровови & комплетна реконструкција на секаков вид кровни конструкции',
      pillars_bullet_2: 'Ѕидање, премиум керамика, гипс картон/LED, санитарија & подови',
      pillar_1: 'Реновација',
      pillar_2: 'Ѕидање',
      pillar_3: 'Кровови',
      pillar_4: 'Керамика',
      pillar_5: 'Гипс/LED',
      pillar_6: 'Санитарија',
      pillar_7: 'Подови',

      srv1_title: 'Нови Кровови & Реконструкција',
      srv1_desc: 'Изведба на нови кровни конструкции и комплетна санација на секаков вид постоечки стари кровови. Поставување здрава дрвена граѓа, класични ќерамиди, лимени покривки, хидроизолација и олуци.',
      srv1_p1: '✓ Нови дрвени конструкции, рогови & слемиња',
      srv1_p2: '✓ Санација и реконструкција на стари кровови',
      srv1_p3: '✓ Сите покривки: ќерамиди, профилен лим, тегола',
      srv1_cta: 'Закажи увид за кров',

      srv2_title: 'Премиум Керамика & Гранитогрес',
      srv2_desc: 'Поставување на керамика од голем формат за модерни бањи, кујни и тераси. Прецизни 45° герунг споеви без пластични лајсни, хидроизолација и епоксидно фугирање.',
      srv2_p1: '✓ Формати: 60x60, 120x60, 120x120cm',
      srv2_p2: '✓ Обработка на герунг агли под 45°',
      srv2_p3: '✓ Линиски скриени сифони во пад',
      srv2_cta: 'Закажи увид за керамика',

      srv3_title: 'Гипс Картон & Скриено LED Светло',
      srv3_desc: 'Архитектонски спуштени тавани, скриени завесници, индиректни LED светлечки канали и акустични преградни ѕидови со врвни Knauf материјали.',
      srv3_p1: '✓ Каскадни модерни тавани со ниши',
      srv3_p2: '✓ Вградување магнетни шини за рефлектори',
      srv3_p3: '✓ Звучна и термо изолација во прегради',
      srv3_cta: 'Закажи увид за гипс',

      srv4_hit: 'ХИТ ИЗБОР',
      srv4_title: 'Винил Подови (LVT / SPC)',
      srv4_desc_html: 'Најмодерното решение за подови денес! <strong class="text-white">100% водоотпорни</strong>, исклучително тивки при чекорење, со луксузна текстура на дрво или природен камен. Идеални за бањи, кујни и цели станови.',
      srv4_p1: '✓ 100% Водоотпорни (SPC јадро без деформација)',
      srv4_p2: '✓ Прецизна монтажа на клик систем или лепење',
      srv4_p3: '✓ Погодно за подно греење и домашни миленици',
      srv4_cta: 'Закажи увид за винил подови',

      srv5_title: 'Дрвени Подови & Паркети',
      srv5_desc: 'Класична топлина на природно дрво. Поставување рибина коска (herringbone / chevron), трислоен паркет, ламинати од висока класа AC4/AC5 и прецизни подни лајсни.',
      srv5_p1: '✓ Рибина коска (Herringbone) шема',
      srv5_p2: '✓ Машинско хоблување со безпрашлив систем',
      srv5_p3: '✓ МДФ бели и алуминиумски лајсни',
      srv5_cta: 'Закажи увид за паркет',

      srv6_title: 'Комплетни Реновации „Клуч на рака“',
      srv6_desc: 'Нема потреба да бркате 5 различни мајстори. ANTHRA ја презема целата одговорност: од рушење на стари ѕидови и шут, преку електрика, вода, гипс и керамика, до подови и чистење.',
      srv6_p1: '✓ Еден одговорен шеф на проект',
      srv6_p2: '✓ Фиксен писмен рок без непредвидени трошоци',
      srv6_p3: '✓ Дневен фото извештај за напредокот',
      srv6_cta: 'Побарај увид за клуч на рака',

      // Inquiry
      inq_badge: 'Директна Проценка',
      inq_title_html: 'Секој простор е уникатен. <br><span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#E5252A]">Цената ја договараме лично</span> на теренски увид.',
      inq_desc_html: 'Не користиме генерички автоматски калкулатори што даваат неточни цени. За да добиете <strong class="text-white">точна и фер понуда без скриени трошоци</strong>, нашиот тим излегува на терен, прави ласерско мерење на објектот и ви нуди најдобри решенија според вашиот буџет и желби.',
      inq_step1: 'Изберете ги потребните работи подолу (керамика, гипс, винил...)',
      inq_step2: 'Испратете со 1 клик директно на WhatsApp или Viber',
      inq_step3: 'Ве контактираме во рок од 2 часа за термин за увид',
      inq_urgent_q: 'Имате итно прашање?',
      inq_urgent_cta: 'Јавете ни се директно:',
      inq_form_title: 'Барање за увид и понуда',
      inq_form_badge: 'ДИРЕКТЕН КОНТАКТ',
      inq_success: '✔ Вашето барање е успешно испратено! Нашиот тим ќе ве контактира наскоро.',
      inq_label_step1: 'Чекор 1: Што сѐ треба да се работи? (изберете повеќе)',
      inq_cb_roofs: 'Кровови (Нови & Санација)',
      inq_cb_roofs_val: 'Кровови (Нов кров / Реконструкција)',
      inq_cb_tiles: 'Керамика (Бања/Кујна)',
      inq_cb_tiles_val: 'Керамика',
      inq_cb_gypsum: 'Гипс картон & LED',
      inq_cb_gypsum_val: 'Гипс картон и LED тавани',
      inq_cb_vinyl: 'Винил подови (LVT)',
      inq_cb_vinyl_val: 'Винил подови (LVT/SPC)',
      inq_cb_parquet: 'Паркет / Ламинат',
      inq_cb_parquet_val: 'Дрвени подови / Паркет',
      inq_cb_hydro: 'Хидроизолација',
      inq_cb_hydro_val: 'Хидроизолација & Инсталации',
      inq_cb_full: 'Комплетна реновација',
      inq_cb_full_val: 'Комплетна реновација клуч на рака',
      inq_label_step2: 'Чекор 2: Тип на објект',
      inq_space_apt: 'Стан',
      inq_space_house: 'Куќа',
      inq_space_biz: 'Деловен',
      inq_space_biz_val: 'Деловен простор',
      inq_label_sqm: 'Приближна површина (m²)',
      inq_ph_sqm: 'Пр: 45 m² или 1 бања',
      inq_label_name: 'Ваше име',
      inq_ph_name: 'Име и презиме',
      inq_label_phone: 'Телефонски број',
      inq_ph_phone: '07X XXX XXX',
      inq_label_city: 'Град / Населба',
      inq_ph_city: 'Пр: Скопје, Центар',
      inq_label_notes: 'Забелешка / Специфични барања (опционално)',
      inq_ph_notes: 'На пр: сакаме водоотпорен винил во ходник и кујна, а во бањата голема керамика 120x60...',
      inq_btn_wa: 'Испрати на WhatsApp',
      inq_btn_viber: 'Испрати на Viber',
      inq_privacy: '* Вашите податоци се безбедни и се користат исклучиво за закажување на терминот за увид.',

      // Gallery
      gal_badge: 'Портфолио',
      gal_title: 'Галерија на изведени објекти',
      gal_subtitle: 'Секоја слика е вистински доказ за прецизноста на ANTHRA. Кликнете на било која слика за зголемен приказ и детали за изведбата.',
      gal_filter_all: 'Сите Проекти',
      gal_filter_roofs: 'Кровови',
      gal_filter_tiles: 'Керамика & Бањи',
      gal_filter_gypsum: 'Гипс & LED Тавани',
      gal_filter_vinyl: 'Винил Подови (LVT)',
      gal_filter_flooring: 'Дрвени Подови & Паркет',
      gal_click_detail: 'Кликни за детален приказ',
      gal_load_more: 'Прикажи повеќе проекти',
      lb_eyebrow: 'ANTHRA МАЈСТОРСКА ИЗВЕДБА',
      lb_cta: 'Сакам ваква изведба →',

      // Why Us
      why1_title: 'Ласерска Геометрија',
      why1_desc: 'Сите прави агли, вертикали и хоризонтали се водат со професионални 360° зелени ласерски нивелири. Нема отстапувања.',
      why2_title: 'Договор и Чист Рок',
      why2_desc: 'Почетокот и крајот на работите се фиксирани со договор. Нема влечење со месеци и нема „исчезнати мајстори“.',
      why3_title: 'Педантност и Ред',
      why3_desc: 'Објектот редовно се чисти од градежен прав, подовите се заштитуваат со дебел картон и филц за време на работа.',
      why4_title: '100% Писмена Гаранција',
      why4_desc: 'Стоиме позади секој квадратен метар што ќе го изведеме. Секоја рекламација се решава експресно.',

      // Contact
      contact_badge: 'Директна Комуникација',
      contact_title: 'Подготвени сте да го уредите вашиот простор?',
      contact_desc: 'Контактирајте нѐ директно преку вашиот омилен канал. Одговараме брзо со сите потребни информации.',
      contact_wa_label: 'WhatsApp Чет / Повик',
      contact_viber_label: 'Viber Порака / Повик',
      contact_info_title: 'Информации за контакт',
      contact_phone_label: 'Телефон за контакт:',
      contact_email_label: 'Официјална е-пошта:',
      contact_area_label: 'Работно подрачје:',
      contact_area_val: 'Скопје и околина (за поголеми објекти цела МК)',
      contact_hours_label: 'Работно време за увиди:',
      contact_hours_val: 'Пон - Саб: 08:00 - 18:00',

      // Footer
      footer_company: 'ANTHRA Градежни Услуги & Реновации',
      footer_slogan: 'Твој простор. Наша експертиза.',
      footer_sub: 'Скопје & цела Македонија • Премиум изведба со договор и гаранција',
      footer_cta: 'Закажи увид →',
      footer_copy: '© 2026 ANTHRA. Сите права се задржани.',
      footer_link_roofs: 'Кровови',
      footer_link_tiles: 'Керамика',
      footer_link_gypsum: 'Гипс Картон',
      footer_link_vinyl: 'Винил Подови (LVT)',
      footer_link_contact: 'Контакт',

      // Mobile Floating Bar & Call Picker Modal
      mobile_call_btn: 'Повикај',
      call_modal_title: 'Одберете број за повик',
      call_modal_sub: 'Директна врска со нашиот тим',
      call_line_1: 'Повикај линија 1',
      call_line_2: 'Повикај линија 2',
      call_action: 'Повикај →',
      call_cancel: 'Откажи'
    },

    sq: {
      meta_title: 'ANTHRA | Hapësira jote. Ekspertiza jonë. - Rinovime premium, qeramikë, gips dhe dysheme vinili',
      meta_desc: 'ANTHRA - Punime ndërtimore premium: çati të reja dhe rikonstruksion i plotë, qeramikë e formatit të madh, tavane të varura me gips dhe ndriçim LED, dysheme vinili rezistente ndaj ujit (LVT/SPC) dhe rinovime çelës në dorë.',

      // Nav
      nav_process: 'Fazat e punimit',
      nav_before_after: 'Para / Pas',
      nav_services: 'Shërbimet',
      nav_gallery: 'Galeria',
      nav_why_us: 'Pse ANTHRA',
      nav_cta: 'Cakto inspektim',
      mobile_nav_before_after: 'Krahasim Para / Pas',
      mobile_nav_services: 'Shërbimet & Dysheme Vinili',
      mobile_nav_gallery: 'Galeria e Projekteve',

      // Hero
      hero_slogan: 'HAPËSIRA JOTE. EKSPERTIZA JONË.',
      hero_title_html: 'Punime ndërtimore premium me <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#E5252A]">saktësi lazerike</span>.',
      hero_subtitle_html: 'Të specializuar për <strong class="text-white font-semibold">ndërtimin e çative të reja &amp; rikonstruksion të plotë të çdo lloj konstruksioni çatie</strong>, <strong class="text-white font-semibold">qeramikë</strong> të formatit të madh, tavane të varura me <strong class="text-white font-semibold">gips &amp; ndriçim LED të fshehur</strong>, dhe <strong class="text-white font-semibold">dysheme vinili (SPC/LVT)</strong> rezistente ndaj ujit.',
      hero_badge1_label: 'Saktësi',
      hero_badge1_val: 'Bashkime 45° (Gjerung)',
      hero_badge2_label: '100% Rezistencë',
      hero_badge2_val: 'Dysheme Vinili SPC',
      hero_badge3_label: 'Garanci',
      hero_badge3_val: 'Afat i kontraktuar',
      hero_cta_primary: 'Cakto inspektim në terren',
      hero_cta_secondary: 'Shiko objektet e realizuara',
      hero_card_certified: 'E CERTIFIKUAR',
      hero_card_caption_html: '<span class="text-[#E5252A] font-bold">● RINOVIM I PLOTË:</span> Tavan i varur me gips dhe LED, parket dhe dysheme vinili',
      hero_stat1: 'Objekte të përfunduara',
      hero_stat2: 'Tolerancë lazerike',
      hero_stat3: 'Garanci kontraktuale',
      hero_specialties: 'Specialitete:',

      // Process
      process_badge: 'Fazat e punimit (Hap pas hapi)',
      process_title: 'Si e transformojmë hapësirën tuaj?',
      process_subtitle: 'Klikoni mbi fazat më poshtë për të parë rrjedhën e punimit real: nga inspektimi profesional dhe matja lazerike, deri te dorëzimi final i hapësirës.',
      stage_tab_1: '1. Inspektim & Demontim',
      stage_tab_2: '2. Gips & Tavane LED',
      stage_tab_3: '3. Vinil & Qeramikë',
      stage_tab_4: '4. Luks Final',
      vis_house_label: 'Objekti: Shtëpi Familjare (4 Dhoma)',
      vis_hover_hint: '• Kalo mbi foto për zmadhim',
      vis_expand_hint: '(Pamje e zmadhuar)',
      vis_collapse_btn: 'Rrjeta 2x2',
      stage_standards_heading: 'Standardet e realizimit ANTHRA:',
      stage_cta: 'Cakto inspektim për hapësirën tënde',

      // Before / After
      ba_badge: 'Rezultate Reale',
      ba_title: 'Krahasim interaktiv: Para dhe Pas',
      ba_subtitle: 'Tërhiqni rrëshqitësin e kuq majtas dhe djathtas për të parë transformimin nga gjendja e vrazhdë në realizim perfekt. Zgjidhni dhomën me butonat ose shigjetat.',
      ba_tab_0: 'Banjo & Qeramikë',
      ba_tab_1: 'Dhomë Ndenjeje',
      ba_tab_2: 'Kuzhinë & Ishull',
      ba_tab_3: 'Dhomë Gjumi & Dysheme',
      ba_real_work: '100% Punim real',
      ba_after_label: 'PAS',
      ba_before_label: 'PARA',
      ba_prev_short: 'E mëparshmja',
      ba_next_short: 'Tjetra',

      // Services
      services_badge: 'Specialitete & Realizim',
      services_title: 'Çfarë bëjmë më së miri',
      pillars_badge: 'Standardi Zyrtar ANTHRA',
      pillars_title: '7 Faza të specializuara punimi',
      pillars_desc: 'Çdo simbol në logon tonë përfaqëson një punim të specializuar ndërtimor me standard preciz mjeshtëror:',
      pillars_list_title: 'Punojmë këto shërbime:',
      pillars_bullet_1: 'Ndërtim çatisë së re & rikonstruksion i plotë i çdo lloj konstruksioni çatie',
      pillars_bullet_2: 'Muratim, qeramikë premium, gips/LED, sanitari & dysheme',
      pillar_1: 'Rinovime',
      pillar_2: 'Muratim',
      pillar_3: 'Çati',
      pillar_4: 'Qeramikë',
      pillar_5: 'Gips/LED',
      pillar_6: 'Sanitari',
      pillar_7: 'Dysheme',

      srv1_title: 'Çati të Reja & Rikonstruksion',
      srv1_desc: 'Ndërtim i konstruksioneve të reja të çative dhe sanim i plotë i çdo lloj çatie ekzistuese. Vendosje e drurit cilësor, tjegulla klasike, mbulesa llamarine, hidroizolim dhe ulluqë.',
      srv1_p1: '✓ Konstruksione të reja druri, trarë & kulme',
      srv1_p2: '✓ Sanim dhe rikonstruksion i çative të vjetra',
      srv1_p3: '✓ Të gjitha mbulesat: tjegulla, llamarinë e profilizuar, tegolë',
      srv1_cta: 'Cakto inspektim për çati',

      srv2_title: 'Qeramikë Premium & Granitogres',
      srv2_desc: 'Shtrim i qeramikës së formatit të madh për banjo, kuzhina dhe tarraca moderne. Bashkime precize 45° (gjerung) pa profile plastike, hidroizolim dhe fugim epoksid.',
      srv2_p1: '✓ Formate: 60x60, 120x60, 120x120cm',
      srv2_p2: '✓ Përpunim këndesh gjerung në 45°',
      srv2_p3: '✓ Sifone lineare të fshehura me pjerrësi',
      srv2_cta: 'Cakto inspektim për qeramikë',

      srv3_title: 'Gips Karton & Ndriçim LED i Fshehur',
      srv3_desc: 'Tavane arkitekturore të varura, perde të fshehura, kanale indirekte LED dhe mure ndarëse akustike me materiale premium Knauf.',
      srv3_p1: '✓ Tavane moderne kaskadë me nishe',
      srv3_p2: '✓ Montim shinash magnetike për reflektorë',
      srv3_p3: '✓ Izolim akustik dhe termik në mure ndarëse',
      srv3_cta: 'Cakto inspektim për gips',

      srv4_hit: 'ZGJEDHJE TOP',
      srv4_title: 'Dysheme Vinili (LVT / SPC)',
      srv4_desc_html: 'Zgjidhja më moderne për dysheme sot! <strong class="text-white">100% rezistente ndaj ujit</strong>, jashtëzakonisht të qeta gjatë ecjes, me teksturë luksoze druri ose guri natyral. Ideale për banjo, kuzhina dhe banesa të plota.',
      srv4_p1: '✓ 100% Rezistente ndaj ujit (bërthamë SPC pa deformim)',
      srv4_p2: '✓ Montim preciz me sistem klik ose ngjitje',
      srv4_p3: '✓ E përshtatshme për ngrohje nën dysheme dhe kafshë shtëpiake',
      srv4_cta: 'Cakto inspektim për vinil',

      srv5_title: 'Dysheme Druri & Parket',
      srv5_desc: 'Ngrohtësi klasike e drurit natyral. Shtrim kockë peshku (herringbone / chevron), parket treshtresor, laminat të klasës së lartë AC4/AC5 dhe lajsna precize.',
      srv5_p1: '✓ Model kockë peshku (Herringbone)',
      srv5_p2: '✓ Lëmim makinerik me sistem pa pluhur',
      srv5_p3: '✓ Lajsna të bardha MDF dhe alumini',
      srv5_cta: 'Cakto inspektim për parket',

      srv6_title: 'Rinovime të Plota „Çelës në Dorë“',
      srv6_desc: 'Nuk ka nevojë të kërkoni 5 mjeshtër të ndryshëm. ANTHRA merr përsipër të gjithë përgjegjësinë: nga rrënimi i mureve dhe largimi i mbeturinave, te rryma, uji, gipsi dhe qeramika, deri te dyshemetë dhe pastrimi.',
      srv6_p1: '✓ Një udhëheqës përgjegjës i projektit',
      srv6_p2: '✓ Afat fiks me shkrim pa shpenzime të papritura',
      srv6_p3: '✓ Raport ditor me foto për ecurinë e punimeve',
      srv6_cta: 'Kërko inspektim çelës në dorë',

      // Inquiry
      inq_badge: 'Vlerësim i Drejtpërdrejtë',
      inq_title_html: 'Çdo hapësirë është unike. <br><span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#E5252A]">Çmimin e dakordojmë personalisht</span> pas inspektimit në terren.',
      inq_desc_html: 'Nuk përdorim kalkulatorë automatikë gjenerikë që japin çmime të pasakta. Për të marrë një <strong class="text-white">ofertë të saktë dhe korrekte pa kosto të fshehura</strong>, ekipi ynë del në terren, bën matje lazerike dhe ju ofron zgjidhjet më të mira sipas buxhetit dhe dëshirave tuaja.',
      inq_step1: 'Zgjidhni punimet e nevojshme më poshtë (qeramikë, gips, vinil...)',
      inq_step2: 'Dërgoni me 1 klik direkt në WhatsApp ose Viber',
      inq_step3: 'Ju kontaktojmë brenda 2 orësh për termin inspektimi',
      inq_urgent_q: 'Keni pyetje urgjente?',
      inq_urgent_cta: 'Na telefononi drejtpërdrejt:',
      inq_form_title: 'Kërkesë për inspektim dhe ofertë',
      inq_form_badge: 'KONTAKT DIREKT',
      inq_success: '✔ Kërkesa juaj u dërgua me sukses! Ekipi ynë do t’ju kontaktojë së shpejti.',
      inq_label_step1: 'Hapi 1: Çfarë punimesh nevojiten? (zgjidhni disa)',
      inq_cb_roofs: 'Çati (Të reja & Sanim)',
      inq_cb_roofs_val: 'Çati (Çati e re / Rikonstruksion)',
      inq_cb_tiles: 'Qeramikë (Banjo/Kuzhinë)',
      inq_cb_tiles_val: 'Qeramikë',
      inq_cb_gypsum: 'Gips karton & LED',
      inq_cb_gypsum_val: 'Gips karton dhe tavane LED',
      inq_cb_vinyl: 'Dysheme vinili (LVT)',
      inq_cb_vinyl_val: 'Dysheme vinili (LVT/SPC)',
      inq_cb_parquet: 'Parket / Laminat',
      inq_cb_parquet_val: 'Dysheme druri / Parket',
      inq_cb_hydro: 'Hidroizolim',
      inq_cb_hydro_val: 'Hidroizolim & Instalime',
      inq_cb_full: 'Rinovimi i plotë',
      inq_cb_full_val: 'Rinovimi i plotë çelës në dorë',
      inq_label_step2: 'Hapi 2: Lloji i objektit',
      inq_space_apt: 'Banesë',
      inq_space_house: 'Shtëpi',
      inq_space_biz: 'Lokal',
      inq_space_biz_val: 'Hapësirë afariste',
      inq_label_sqm: 'Sipërfaqja e përafërt (m²)',
      inq_ph_sqm: 'P.sh.: 45 m² ose 1 banjo',
      inq_label_name: 'Emri juaj',
      inq_ph_name: 'Emri dhe mbiemri',
      inq_label_phone: 'Numri i telefonit',
      inq_ph_phone: '07X XXX XXX',
      inq_label_city: 'Qyteti / Lagjja',
      inq_ph_city: 'P.sh.: Shkup, Qendër',
      inq_label_notes: 'Shënim / Kërkesa specifike (opsionale)',
      inq_ph_notes: 'P.sh.: dëshirojmë vinil rezistent ndaj ujit në korridor dhe kuzhinë, kurse në banjo qeramikë 120x60...',
      inq_btn_wa: 'Dërgo në WhatsApp',
      inq_btn_viber: 'Dërgo në Viber',
      inq_privacy: '* Të dhënat tuaja janë të sigurta dhe përdoren vetëm për caktimin e terminit të inspektimit.',

      // Gallery
      gal_badge: 'Portofolio',
      gal_title: 'Galeria e objekteve të realizuara',
      gal_subtitle: 'Çdo fotografi është dëshmi reale e saktësisë së ANTHRA. Klikoni mbi çdo foto për pamje të zmadhuar dhe detaje të realizimit.',
      gal_filter_all: 'Të gjitha Projektet',
      gal_filter_roofs: 'Çati',
      gal_filter_tiles: 'Qeramikë & Banjo',
      gal_filter_gypsum: 'Gips & Tavane LED',
      gal_filter_vinyl: 'Dysheme Vinili (LVT)',
      gal_filter_flooring: 'Dysheme Druri & Parket',
      gal_click_detail: 'Kliko për pamje të detajuar',
      gal_load_more: 'Shfaq më shumë projekte',
      lb_eyebrow: 'REALIZIM MJESHTËROR ANTHRA',
      lb_cta: 'Dua një realizim të tillë →',

      // Why Us
      why1_title: 'Gjeometri Lazerike',
      why1_desc: 'Të gjitha këndet e drejta, vertikalet dhe horizontalet maten me nivelues profesionalë lazerikë 360° të gjelbër. Zero devijime.',
      why2_title: 'Kontratë dhe Afat i Qartë',
      why2_desc: 'Fillimi dhe mbarimi i punimeve fiksohen me kontratë. Pa zvarritje me muaj dhe pa „mjeshtër të zhdukur“.',
      why3_title: 'Pastërti dhe Rregull',
      why3_desc: 'Objekti pastrohet rregullisht nga pluhuri ndërtimor, ndërsa dyshemetë mbrohen me karton të trashë dhe filc gjatë punës.',
      why4_title: '100% Garanci me Shkrim',
      why4_desc: 'Qëndrojmë pas çdo metri katror që realizojmë. Çdo reklamim zgjidhet me shpejtësi maksimale.',

      // Contact
      contact_badge: 'Komunikim Direkt',
      contact_title: 'Jeni gati të rregulloni hapësirën tuaj?',
      contact_desc: 'Na kontaktoni drejtpërdrejt përmes kanalit tuaj të preferuar. Përgjigjemi shpejt me të gjitha informacionet e nevojshme.',
      contact_wa_label: 'WhatsApp Mesazh / Thirrje',
      contact_viber_label: 'Viber Mesazh / Thirrje',
      contact_info_title: 'Informacione kontakti',
      contact_phone_label: 'Telefoni i kontaktit:',
      contact_email_label: 'E-mail zyrtar:',
      contact_area_label: 'Zona e punës:',
      contact_area_val: 'Shkup dhe rrethinë (për objekte të mëdha gjithë RMV)',
      contact_hours_label: 'Orari i punës për inspektime:',
      contact_hours_val: 'Hën - Sht: 08:00 - 18:00',

      // Footer
      footer_company: 'ANTHRA Shërbime Ndërtimore & Rinovime',
      footer_slogan: 'Hapësira jote. Ekspertiza jonë.',
      footer_sub: 'Shkup & gjithë Maqedonia • Realizim premium me kontratë dhe garanci',
      footer_cta: 'Cakto inspektim →',
      footer_copy: '© 2026 ANTHRA. Të gjitha të drejtat janë të rezervuara.',
      footer_link_roofs: 'Çati',
      footer_link_tiles: 'Qeramikë',
      footer_link_gypsum: 'Gips Karton',
      footer_link_vinyl: 'Dysheme Vinili (LVT)',
      footer_link_contact: 'Kontakt',

      // Mobile Floating Bar & Call Picker Modal
      mobile_call_btn: 'Telefono',
      call_modal_title: 'Zgjidhni numrin për thirrje',
      call_modal_sub: 'Lidhje direkte me ekipin tonë',
      call_line_1: 'Telefono linjën 1',
      call_line_2: 'Telefono linjën 2',
      call_action: 'Telefono →',
      call_cancel: 'Anulo'
    },

    en: {
      meta_title: 'ANTHRA | Your Space. Our Expertise. - Premium Renovations, Ceramics, Drywall & Vinyl Flooring',
      meta_desc: 'ANTHRA - Premium construction craftsmanship: new roofs and complete roof reconstruction, large-format ceramics, drywall & recessed LED ceilings, waterproof vinyl (LVT/SPC) flooring, and full turnkey renovations.',

      // Nav
      nav_process: 'Work Phases',
      nav_before_after: 'Before / After',
      nav_services: 'Services',
      nav_gallery: 'Gallery',
      nav_why_us: 'Why ANTHRA',
      nav_cta: 'Book Inspection',
      mobile_nav_before_after: 'Before / After Split',
      mobile_nav_services: 'Services & Vinyl Flooring',
      mobile_nav_gallery: 'Project Gallery',

      // Hero
      hero_slogan: 'YOUR SPACE. OUR EXPERTISE.',
      hero_title_html: 'Premium construction craftsmanship with <span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#E5252A]">laser precision</span>.',
      hero_subtitle_html: 'Specialized in <strong class="text-white font-semibold">new roofs &amp; complete reconstruction of all roof structures</strong>, large-format <strong class="text-white font-semibold">ceramics</strong>, suspended <strong class="text-white font-semibold">drywall ceilings with recessed LED lighting</strong>, and waterproof <strong class="text-white font-semibold">vinyl (SPC/LVT) flooring</strong>.',
      hero_badge1_label: 'Precision',
      hero_badge1_val: '45° Mitered Edges',
      hero_badge2_label: '100% Waterproof',
      hero_badge2_val: 'SPC Vinyl Flooring',
      hero_badge3_label: 'Warranty',
      hero_badge3_val: 'Contracted Deadline',
      hero_cta_primary: 'Book On-Site Inspection',
      hero_cta_secondary: 'View Completed Projects',
      hero_card_certified: 'CERTIFIED',
      hero_card_caption_html: '<span class="text-[#E5252A] font-bold">● FULL RENOVATION:</span> Suspended drywall LED ceiling, parquet &amp; vinyl flooring',
      hero_stat1: 'Projects Completed',
      hero_stat2: 'Laser Tolerance',
      hero_stat3: 'Contract Warranty',
      hero_specialties: 'Specialties:',

      // Process
      process_badge: 'Work Phases (Step by Step)',
      process_title: 'How do we transform your space?',
      process_subtitle: 'Click the phases below to see the real execution flow: from expert on-site inspection and laser measuring to a finished, move-in-ready space.',
      stage_tab_1: '1. Inspection & Demolition',
      stage_tab_2: '2. Drywall & LED Ceilings',
      stage_tab_3: '3. Vinyl & Ceramics',
      stage_tab_4: '4. Final Luxury',
      vis_house_label: 'Project: Family House (4 Rooms)',
      vis_hover_hint: '• Hover to expand',
      vis_expand_hint: '(Expanded view)',
      vis_collapse_btn: '2x2 grid',
      stage_standards_heading: 'ANTHRA Execution Standards:',
      stage_cta: 'Book an inspection for your space',

      // Before / After
      ba_badge: 'Real Results',
      ba_title: 'Interactive Comparison: Before & After',
      ba_subtitle: 'Drag the red slider left and right to see the transformation from raw shell to precision finish. Switch rooms using the tabs or arrows.',
      ba_tab_0: 'Bathroom & Tiles',
      ba_tab_1: 'Living Room',
      ba_tab_2: 'Kitchen & Island',
      ba_tab_3: 'Bedroom & Floor',
      ba_real_work: '100% Real Craftsmanship',
      ba_after_label: 'AFTER',
      ba_before_label: 'BEFORE',
      ba_prev_short: 'Previous',
      ba_next_short: 'Next',

      // Services
      services_badge: 'Specialties & Execution',
      services_title: 'What we do best',
      pillars_badge: 'Official ANTHRA Standard',
      pillars_title: '7 Specialized Execution Phases',
      pillars_desc: 'Every symbol in our logo represents a specialized construction discipline delivered with precision craftsmanship:',
      pillars_list_title: 'Our core services:',
      pillars_bullet_1: 'New roof construction & complete reconstruction of all roof structure types',
      pillars_bullet_2: 'Masonry, premium ceramics, drywall/LED, sanitary installations & flooring',
      pillar_1: 'Renovation',
      pillar_2: 'Masonry',
      pillar_3: 'Roofing',
      pillar_4: 'Ceramics',
      pillar_5: 'Drywall/LED',
      pillar_6: 'Sanitary',
      pillar_7: 'Flooring',

      srv1_title: 'New Roofs & Reconstruction',
      srv1_desc: 'Construction of new roof structures and complete restoration of all types of existing roofs. Quality timber framing, classic clay tiles, metal roofing, waterproofing, and gutters.',
      srv1_p1: '✓ New timber framing, rafters & ridges',
      srv1_p2: '✓ Restoration & reconstruction of old roofs',
      srv1_p3: '✓ All coverings: clay tiles, profiled metal, shingles',
      srv1_cta: 'Book roof inspection',

      srv2_title: 'Premium Ceramics & Porcelain',
      srv2_desc: 'Large-format tile installation for modern bathrooms, kitchens, and terraces. Precision 45° mitered corners without plastic trims, waterproofing, and epoxy grouting.',
      srv2_p1: '✓ Formats: 60x60, 120x60, 120x120cm',
      srv2_p2: '✓ Precision 45° mitered corner cuts',
      srv2_p3: '✓ Concealed linear drains with exact slope',
      srv2_cta: 'Book tiling inspection',

      srv3_title: 'Drywall & Recessed LED Lighting',
      srv3_desc: 'Architectural suspended ceilings, concealed curtain coves, indirect LED lighting channels, and acoustic partition walls built with premium Knauf systems.',
      srv3_p1: '✓ Modern multi-level ceilings & niches',
      srv3_p2: '✓ Recessed magnetic track lighting channels',
      srv3_p3: '✓ Thermal & acoustic insulation in partitions',
      srv3_cta: 'Book drywall inspection',

      srv4_hit: 'TOP CHOICE',
      srv4_title: 'Vinyl Flooring (LVT / SPC)',
      srv4_desc_html: 'Today’s most advanced flooring solution! <strong class="text-white">100% waterproof</strong>, remarkably quiet underfoot, with realistic wood or natural stone textures. Ideal for bathrooms, kitchens, and entire apartments.',
      srv4_p1: '✓ 100% Waterproof (rigid SPC core, zero warping)',
      srv4_p2: '✓ Precision click-lock or glue-down installation',
      srv4_p3: '✓ Compatible with underfloor heating & pets',
      srv4_cta: 'Book vinyl flooring inspection',

      srv5_title: 'Wood Flooring & Parquet',
      srv5_desc: 'The timeless warmth of natural wood. Herringbone and chevron patterns, engineered three-layer parquet, high-class AC4/AC5 laminate, and crisp baseboards.',
      srv5_p1: '✓ Herringbone & chevron parquet layouts',
      srv5_p2: '✓ Dust-free machine sanding & finishing',
      srv5_p3: '✓ White MDF & aluminum skirting boards',
      srv5_cta: 'Book parquet inspection',

      srv6_title: 'Complete Turnkey Renovations',
      srv6_desc: 'No need to chase 5 different contractors. ANTHRA takes full responsibility: from demolition and debris removal through electrical, plumbing, drywall, and tiling, to flooring and final cleanup.',
      srv6_p1: '✓ One dedicated project manager',
      srv6_p2: '✓ Fixed written deadline with zero hidden costs',
      srv6_p3: '✓ Daily photo progress reports',
      srv6_cta: 'Request turnkey inspection',

      // Inquiry
      inq_badge: 'Direct Estimate',
      inq_title_html: 'Every space is unique. <br><span class="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-[#E5252A]">We agree on the price in person</span> during an on-site visit.',
      inq_desc_html: 'We do not use generic automated calculators that give inaccurate estimates. To give you an <strong class="text-white">accurate and fair quote with zero hidden costs</strong>, our team visits your property, takes laser measurements, and recommends the best solution for your budget and vision.',
      inq_step1: 'Select the work you need below (ceramics, drywall, vinyl...)',
      inq_step2: 'Send with 1 click directly to WhatsApp or Viber',
      inq_step3: 'We contact you within 2 hours to schedule your inspection',
      inq_urgent_q: 'Have an urgent question?',
      inq_urgent_cta: 'Call us directly:',
      inq_form_title: 'Inspection & Quote Request',
      inq_form_badge: 'DIRECT CONTACT',
      inq_success: '✔ Your request has been sent! Our team will contact you shortly.',
      inq_label_step1: 'Step 1: What work is needed? (select multiple)',
      inq_cb_roofs: 'Roofing (New & Repair)',
      inq_cb_roofs_val: 'Roofing (New Roof / Reconstruction)',
      inq_cb_tiles: 'Ceramics (Bath/Kitchen)',
      inq_cb_tiles_val: 'Ceramics & Tiling',
      inq_cb_gypsum: 'Drywall & LED',
      inq_cb_gypsum_val: 'Drywall & LED Ceilings',
      inq_cb_vinyl: 'Vinyl Flooring (LVT)',
      inq_cb_vinyl_val: 'Vinyl Flooring (LVT/SPC)',
      inq_cb_parquet: 'Parquet / Laminate',
      inq_cb_parquet_val: 'Wood Flooring / Parquet',
      inq_cb_hydro: 'Waterproofing',
      inq_cb_hydro_val: 'Waterproofing & Installations',
      inq_cb_full: 'Full Renovation',
      inq_cb_full_val: 'Complete Turnkey Renovation',
      inq_label_step2: 'Step 2: Property Type',
      inq_space_apt: 'Apartment',
      inq_space_house: 'House',
      inq_space_biz: 'Commercial',
      inq_space_biz_val: 'Commercial Space',
      inq_label_sqm: 'Approximate Area (m²)',
      inq_ph_sqm: 'e.g. 45 m² or 1 bathroom',
      inq_label_name: 'Your Name',
      inq_ph_name: 'Full name',
      inq_label_phone: 'Phone Number',
      inq_ph_phone: '07X XXX XXX',
      inq_label_city: 'City / Area',
      inq_ph_city: 'e.g. Skopje, Center',
      inq_label_notes: 'Notes / Specific Requirements (optional)',
      inq_ph_notes: 'e.g. waterproof vinyl in hallway and kitchen, large 120x60 ceramics in bathroom...',
      inq_btn_wa: 'Send via WhatsApp',
      inq_btn_viber: 'Send via Viber',
      inq_privacy: '* Your details are safe and used solely to schedule your on-site inspection.',

      // Gallery
      gal_badge: 'Portfolio',
      gal_title: 'Completed Projects Gallery',
      gal_subtitle: 'Every photo is real proof of ANTHRA’s precision. Click any image for a larger view and execution details.',
      gal_filter_all: 'All Projects',
      gal_filter_roofs: 'Roofing',
      gal_filter_tiles: 'Ceramics & Baths',
      gal_filter_gypsum: 'Drywall & LED',
      gal_filter_vinyl: 'Vinyl Flooring (LVT)',
      gal_filter_flooring: 'Wood & Parquet',
      gal_click_detail: 'Click for detailed view',
      gal_load_more: 'Show more projects',
      lb_eyebrow: 'ANTHRA MASTER CRAFTSMANSHIP',
      lb_cta: 'I want a finish like this →',

      // Why Us
      why1_title: 'Laser Geometry',
      why1_desc: 'All right angles, verticals, and horizontals are aligned with professional 360° green laser levels. Zero deviations.',
      why2_title: 'Contract & Clear Deadline',
      why2_desc: 'Start and completion dates are locked in by contract. No months-long delays and no disappearing contractors.',
      why3_title: 'Tidiness & Care',
      why3_desc: 'The job site is regularly cleared of dust, and floors are protected with heavy-duty cardboard and felt throughout the work.',
      why4_title: '100% Written Warranty',
      why4_desc: 'We stand behind every square meter we build. Any warranty claim is resolved promptly.',

      // Contact
      contact_badge: 'Direct Communication',
      contact_title: 'Ready to upgrade your space?',
      contact_desc: 'Reach out directly through your preferred channel. We respond quickly with all the information you need.',
      contact_wa_label: 'WhatsApp Chat / Call',
      contact_viber_label: 'Viber Message / Call',
      contact_info_title: 'Contact Information',
      contact_phone_label: 'Contact Phone:',
      contact_email_label: 'Official Email:',
      contact_area_label: 'Service Area:',
      contact_area_val: 'Skopje & surroundings (all of Macedonia for larger projects)',
      contact_hours_label: 'Inspection Hours:',
      contact_hours_val: 'Mon - Sat: 08:00 - 18:00',

      // Footer
      footer_company: 'ANTHRA Construction & Renovations',
      footer_slogan: 'Your Space. Our Expertise.',
      footer_sub: 'Skopje & all of Macedonia • Premium execution with contract & warranty',
      footer_cta: 'Book Inspection →',
      footer_copy: '© 2026 ANTHRA. All rights reserved.',
      footer_link_roofs: 'Roofing',
      footer_link_tiles: 'Ceramics',
      footer_link_gypsum: 'Drywall',
      footer_link_vinyl: 'Vinyl Flooring (LVT)',
      footer_link_contact: 'Contact',

      // Mobile Floating Bar & Call Picker Modal
      mobile_call_btn: 'Call',
      call_modal_title: 'Choose a number to call',
      call_modal_sub: 'Direct line to our team',
      call_line_1: 'Call line 1',
      call_line_2: 'Call line 2',
      call_action: 'Call →',
      call_cancel: 'Cancel'
    }
  };

  const structuredData = {
    mk: {
      standardCategories: {
        roofs: 'Кровови & Санација',
        tiles: 'Керамика & Бањи',
        gypsum: 'Гипс & LED Тавани',
        vinyl: 'Винил Подови (LVT/SPC)',
        flooring: 'Дрвени Подови & Паркет',
        renovation: 'Комплетна Реновација'
      },
      defaultProjectTitle: 'Проект на ANTHRA',
      defaultProjectDesc: 'Професионална изведба со највисок квалитет.',
      beforeAfterSlides: [
        {
          id: 0,
          name: 'Бања & Керамика',
          title: 'Бања со керамика 120x60, ниша со LED и скриен сифон',
          beforeImg: 'assets/images/renovation-before.jpg',
          afterImg: 'assets/images/tiles-bathroom.jpg',
          beforeDetail: 'Сурова состојба: отстранета стара керамика, цевки и шут',
          afterDetail: 'Керамика 120x60 • Ниша со LED • 45° Герунг',
          beforeLegend: '0% Суров простор',
          afterLegend: '100% Финален луксуз'
        },
        {
          id: 1,
          name: 'Дневна Соба',
          title: 'Дневна соба со каскаден Knauf LED таван и ТВ панел',
          beforeImg: 'assets/images/living-before.jpg',
          afterImg: 'assets/images/living-after.jpg',
          beforeDetail: 'Рушење, суров бетонски плафон и отворени електрични канали',
          afterDetail: 'Спуштен Knauf таван со скриено LED светло • Дрвен ТВ панел',
          beforeLegend: '0% Бетон & Кабли',
          afterLegend: '100% Премиум Дневна Соба'
        },
        {
          id: 2,
          name: 'Кујна & Остров',
          title: 'Модерна кујна со мермерен остров и керамика 120x60',
          beforeImg: 'assets/images/kitchen-before.jpg',
          afterImg: 'assets/images/kitchen-after.jpg',
          beforeDetail: 'Отстранети стари елементи, соголена ѕидарија и отворени цевки',
          afterDetail: 'Мермерен остров • Гранитна керамика 120x60 • Вградено LED',
          beforeLegend: '0% Демонтиран простор',
          afterLegend: '100% Модерен отворен концепт'
        },
        {
          id: 3,
          name: 'Спална & Под',
          title: 'Спална соба со природна рибина коска паркет и сокриена завесница',
          beforeImg: 'assets/images/bedroom-before.jpg',
          afterImg: 'assets/images/bedroom-after.jpg',
          beforeDetail: 'Испукана бетонска кошулица и припрема на подлога со прајмер',
          afterDetail: 'Рибина коска паркет • 8cm бели MDF лајсни • Ласерска нивелација',
          beforeLegend: '0% Нерамен бетон',
          afterLegend: '100% Совршена подна изведба'
        }
      ],
      stageData: {
        1: {
          title: 'Фаза 1: Увид на терен, Демонтажа & Подготовка',
          badge: 'Увид & Подготовка',
          desc: 'Секој успешен простор започнува со точна ласерска геометрија. Излегуваме на терен, го отстрануваме стариот материјал, ги испитуваме подовите и ѕидовите со професионални ласерски нивелири со толеранција под 1mm и ја подготвуваме основата низ сите 4 простории од објектот.',
          rooms: [
            { name: 'Бања', status: 'Демонтажа & шут', img: 'assets/images/renovation-before.jpg' },
            { name: 'Дневна Соба', status: 'Суров бетон & кабли', img: 'assets/images/living-before.jpg' },
            { name: 'Кујна', status: 'Инсталации & ѕид', img: 'assets/images/kitchen-before.jpg' },
            { name: 'Спална Соба', status: 'Припрема на подлога', img: 'assets/images/bedroom-before.jpg' }
          ],
          points: [
            'Ласерска проверка на рамнини и прави агли (90°)',
            'Чиста демонтажа и организиран одвоз на градежен шут',
            'Хидроизолациска подготовка и прајмери за максимална атхезија'
          ]
        },
        2: {
          title: 'Фаза 2: Сува Градба, Гипс Картон & Скриено LED Светло',
          badge: 'Архитектура на Тавани',
          desc: 'Изведба на модерни каскадни спуштени тавани со Knauf системи низ целата куќа. Вградуваме алуминиумски профили за скриени индиректни LED светла, завесници и акустични преградни ѕидови со камена волна.',
          rooms: [
            { name: 'Бања', status: 'Влагоотпорен гипс', img: 'assets/images/phase-drywall-bath.jpg' },
            { name: 'Дневна Соба', status: 'Knauf каскаден таван', img: 'assets/images/gypsum-ceiling.jpg' },
            { name: 'Кујна', status: 'LED кутија за аспиратор', img: 'assets/images/phase-drywall-kitchen.jpg' },
            { name: 'Спална Соба', status: 'Сокриена завесница', img: 'assets/images/phase-drywall-bedroom.jpg' }
          ],
          points: [
            'Knauf алуминиумска подконструкција со анкер висење без вибрации',
            'Алуминиумски канали за вградени магнетни шини и LED траки',
            'Педантно бандажирање со мрежа и Q4 финиш без видливи споеви'
          ]
        },
        3: {
          title: 'Фаза 3: Керамика Голем Формат & Премиум Винил Подови',
          badge: 'Мајсторска Изведба',
          desc: 'Поставување на керамика од голем формат (120x60 / 120x120) со дијамантски 45° герунг споеви во влажните зони, и премиум водоотпорни LVT/SPC винил подови и паркет со висока звучна изолација.',
          rooms: [
            { name: 'Бања', status: 'Керамика 120x60 & герунг', img: 'assets/images/phase-tiling-bath.jpg' },
            { name: 'Дневна Соба', status: 'SPC винил монтажа', img: 'assets/images/flooring-vinyl.jpg' },
            { name: 'Кујна', status: 'Гранитна подна керамика', img: 'assets/images/phase-tiling-kitchen.jpg' },
            { name: 'Спална Соба', status: 'Рибина коска паркет', img: 'assets/images/flooring-parquet.jpg' }
          ],
          points: [
            'Герунг обработка на сите надворешни агли под 45° без пластични лајсни',
            'Водоотпорни SPC Винил подови – тивки, топли и идеални за кујни и бањи',
            'Ласерски дистанцери и 2-компонентни епоксидни фуги отпорни на дамки'
          ]
        },
        4: {
          title: 'Фаза 4: Финален Луксуз & Контрола на Квалитет',
          badge: 'Твој простор. Наша експертиза.',
          desc: 'Финална монтажа на санитарија, 8cm бели MDF лајсни за подови, тестирање на осветлувањето и детално примопредавање на чист и готов објект според договор клуч на рака.',
          rooms: [
            { name: 'Бања', status: 'Финален луксуз', img: 'assets/images/tiles-bathroom.jpg' },
            { name: 'Дневна Соба', status: 'Премиум изведба', img: 'assets/images/living-after.jpg' },
            { name: 'Кујна', status: 'Мермерен остров & LED', img: 'assets/images/kitchen-after.jpg' },
            { name: 'Спална Соба', status: 'Комплетиран комфор', img: 'assets/images/bedroom-after.jpg' }
          ],
          points: [
            'Детална проверка на секој раб и фуга со сопственикот',
            'Писмена гаранција за стабилност и квалитет на изведбата',
            'Просторот се предава целосно исчистен и подготвен за живеење'
          ]
        }
      },
      staticGallery: [
        {
          badge: 'Кровови & Санација',
          cardTitle: 'Нов Кров & Кровна Конструкција',
          title: 'Изведба на Нов Кров и Комплетна Реконструкција',
          desc: 'Комплетна изведба на нова кровна конструкција: здрава дрвена чамова граѓа, паропропусна и водонепропусна фолија, поставување модерни антрацит ќерамиди, кровни прозорци и ламаринени опшивки со олуци.'
        },
        {
          badge: 'Керамика & Бањи',
          cardTitle: 'Мастер Бања 120x60cm',
          title: 'Мастер Бања со Голем Формат Мермерна Керамика',
          desc: 'Изведба на бања со керамика 120x60cm, нивелирање без запнувања, 45° герунг на сите рабови и вградена ниша со скриено LED светло.'
        },
        {
          badge: 'Гипс Картон',
          cardTitle: 'Каскаден Таван со Скриен LED',
          title: 'Декоративен Каскаден LED Таван & ТВ Акустичен Ѕид',
          desc: 'Спуштен таван од гипс картон Knauf со профили за индиректно топло LED светло и елегантен ТВ блок со дрвени летвички.'
        },
        {
          badge: 'Винил Подови (LVT/SPC)',
          cardTitle: 'Водоотпорен SPC Клик Под',
          title: 'Монтажа на Премиум Водоотпорен SPC Винил Под',
          desc: 'Поставување на најнова генерација водоотпорен SPC винил под со ласерски дистанцери и 100% стабилност на влага за цел стан.'
        },
        {
          badge: 'Дрвени Подови',
          cardTitle: 'Дабов Паркет Herringbone',
          title: 'Природен Дабов Паркет - Рибина Коска (Herringbone)',
          desc: 'Прецизно поставување на масивен дабов паркет во шема на рибина коска со беспрекорен премин кон керамички под.'
        },
        {
          badge: 'Комплетна Реновација',
          cardTitle: 'Дневен Боравок & Салон',
          title: 'Комплетно Реновиран Дневен Престој',
          desc: 'Комплетна реновација клуч на рака: нови подови, гипсарски тавани со индиректно светло, керамика во кујнскиот дел и молерски финиш.'
        },
        {
          badge: 'Пред Реновирање',
          cardTitle: 'Сурова Состојба на Бањата',
          title: 'Бања во сурова фаза на рушење & инсталации',
          desc: 'Истата бања пред почетокот на реновирањето: отстранета стара керамика, припрема на водоводна инсталација и ниша за туш пред финалната изведба со голем формат керамика.'
        }
      ],
      inquiry: {
        missingFieldsAlert: 'Ве молиме пополнете ги задолжителните полиња (Име и Телефон) пред да испратите.',
        defaultCity: 'Скопје',
        defaultSpace: 'Стан',
        defaultSqm: 'Ориентационо',
        defaultServices: 'Општо барање за увид',
        greeting: 'Почитувани ANTHRA,\nБи сакал да закажам теренски увид:',
        labelName: 'Име',
        labelPhone: 'Телефон',
        labelCity: 'Град/Локација',
        labelSpace: 'Објект',
        labelServices: 'Потребни услуги',
        labelNotes: 'Забелешка',
        closing: 'Ве молам за повратна информација за термин за увид.'
      }
    },

    sq: {
      standardCategories: {
        roofs: 'Çati & Rikonstruksion',
        tiles: 'Qeramikë & Banjo',
        gypsum: 'Gips & Tavane LED',
        vinyl: 'Dysheme Vinili (LVT/SPC)',
        flooring: 'Dysheme Druri & Parket',
        renovation: 'Rinovimi i Plotë'
      },
      defaultProjectTitle: 'Projekt i ANTHRA',
      defaultProjectDesc: 'Realizim profesional me cilësinë më të lartë.',
      beforeAfterSlides: [
        {
          id: 0,
          name: 'Banjo & Qeramikë',
          title: 'Banjo me qeramikë 120x60, nishe me LED dhe sifon të fshehur',
          beforeImg: 'assets/images/renovation-before.jpg',
          afterImg: 'assets/images/tiles-bathroom.jpg',
          beforeDetail: 'Gjendja e vrazhdë: qeramika e vjetër e hequr, tuba dhe mbeturina',
          afterDetail: 'Qeramikë 120x60 • Nishe me LED • 45° Gjerung',
          beforeLegend: '0% Hapësirë e vrazhdë',
          afterLegend: '100% Luks final'
        },
        {
          id: 1,
          name: 'Dhomë Ndenjeje',
          title: 'Dhomë ndenjeje me tavan kaskadë Knauf LED dhe panel TV',
          beforeImg: 'assets/images/living-before.jpg',
          afterImg: 'assets/images/living-after.jpg',
          beforeDetail: 'Rrënim, tavan betoni i papërpunuar dhe kanale të hapura elektrike',
          afterDetail: 'Tavan i varur Knauf me ndriçim LED të fshehur • Panel TV prej druri',
          beforeLegend: '0% Beton & Kabllo',
          afterLegend: '100% Dhomë Ndenjeje Premium'
        },
        {
          id: 2,
          name: 'Kuzhinë & Ishull',
          title: 'Kuzhinë moderne me ishull mermeri dhe qeramikë 120x60',
          beforeImg: 'assets/images/kitchen-before.jpg',
          afterImg: 'assets/images/kitchen-after.jpg',
          beforeDetail: 'Elementet e vjetra të hequra, muraturë e zhveshur dhe tuba të hapur',
          afterDetail: 'Ishull mermeri • Qeramikë graniti 120x60 • LED i integruar',
          beforeLegend: '0% Hapësirë e demontuar',
          afterLegend: '100% Koncept modern i hapur'
        },
        {
          id: 3,
          name: 'Dhomë Gjumi & Dysheme',
          title: 'Dhomë gjumi me parket natyral kockë peshku dhe perde të fshehur',
          beforeImg: 'assets/images/bedroom-before.jpg',
          afterImg: 'assets/images/bedroom-after.jpg',
          beforeDetail: 'Shtresë betoni e plasaritur dhe përgatitje e bazës me prajmer',
          afterDetail: 'Parket kockë peshku • Lajsna MDF të bardha 8cm • Nivelim lazerik',
          beforeLegend: '0% Beton i parrafshët',
          afterLegend: '100% Dysheme perfekte'
        }
      ],
      stageData: {
        1: {
          title: 'Faza 1: Inspektim në Terren, Demontim & Përgatitje',
          badge: 'Inspektim & Përgatitje',
          desc: 'Çdo hapësirë e suksesshme fillon me gjeometri të saktë lazerike. Dalim në terren, heqim materialin e vjetër, kontrollojmë dyshemetë dhe muret me nivelues profesionalë lazerikë me tolerancë nën 1mm dhe përgatisim bazën në të 4 dhomat e objektit.',
          rooms: [
            { name: 'Banjo', status: 'Demontim & mbeturina', img: 'assets/images/renovation-before.jpg' },
            { name: 'Dhomë Ndenjeje', status: 'Beton i vrazhdë & kabllo', img: 'assets/images/living-before.jpg' },
            { name: 'Kuzhinë', status: 'Instalime & mur', img: 'assets/images/kitchen-before.jpg' },
            { name: 'Dhomë Gjumi', status: 'Përgatitje e bazës', img: 'assets/images/bedroom-before.jpg' }
          ],
          points: [
            'Kontroll lazerik i rrafsheve dhe këndeve të drejta (90°)',
            'Demontim i pastër dhe transport i organizuar i mbeturinave ndërtimore',
            'Përgatitje hidroizoluese dhe prajmerë për ngjitje maksimale'
          ]
        },
        2: {
          title: 'Faza 2: Ndërtim i Thatë, Gips Karton & Ndriçim LED i Fshehur',
          badge: 'Arkitekturë e Tavaneve',
          desc: 'Realizim i tavaneve moderne kaskadë të varura me sisteme Knauf në të gjithë shtëpinë. Montojmë profile alumini për drita indirekte LED, perde të fshehura dhe mure ndarëse akustike me lesh guri.',
          rooms: [
            { name: 'Banjo', status: 'Gips rezistent ndaj lagështisë', img: 'assets/images/phase-drywall-bath.jpg' },
            { name: 'Dhomë Ndenjeje', status: 'Tavan kaskadë Knauf', img: 'assets/images/gypsum-ceiling.jpg' },
            { name: 'Kuzhinë', status: 'Kuti LED për aspirator', img: 'assets/images/phase-drywall-kitchen.jpg' },
            { name: 'Dhomë Gjumi', status: 'Perde e fshehur', img: 'assets/images/phase-drywall-bedroom.jpg' }
          ],
          points: [
            'Nënkonstruksion alumini Knauf me varëse anker pa vibrime',
            'Kanale alumini për shina magnetike dhe shirita LED të integruar',
            'Bandazhim preciz me rrjetë dhe përfundim Q4 pa bashkime të dukshme'
          ]
        },
        3: {
          title: 'Faza 3: Qeramikë Formati i Madh & Dysheme Vinili Premium',
          badge: 'Realizim Mjeshtëror',
          desc: 'Shtrim i qeramikës së formatit të madh (120x60 / 120x120) me bashkime diamanti 45° gjerung në zonat me lagështi, dhe dysheme premium vinili LVT/SPC rezistente ndaj ujit e parket me izolim të lartë akustik.',
          rooms: [
            { name: 'Banjo', status: 'Qeramikë 120x60 & gjerung', img: 'assets/images/phase-tiling-bath.jpg' },
            { name: 'Dhomë Ndenjeje', status: 'Montim vinili SPC', img: 'assets/images/flooring-vinyl.jpg' },
            { name: 'Kuzhinë', status: 'Qeramikë graniti dyshemeje', img: 'assets/images/phase-tiling-kitchen.jpg' },
            { name: 'Dhomë Gjumi', status: 'Parket kockë peshku', img: 'assets/images/flooring-parquet.jpg' }
          ],
          points: [
            'Përpunim gjerung në të gjitha këndet e jashtme në 45° pa lajsna plastike',
            'Dysheme vinili SPC rezistente ndaj ujit – të qeta, të ngrohta dhe ideale për kuzhina e banjo',
            'Distancues lazerikë dhe fuga epokside 2-komponentëshe rezistente ndaj njollave'
          ]
        },
        4: {
          title: 'Faza 4: Luks Final & Kontroll i Cilësisë',
          badge: 'Hapësira jote. Ekspertiza jonë.',
          desc: 'Montimi final i sanitarisë, lajsnave të bardha MDF 8cm, testimi i ndriçimit dhe dorëzimi i detajuar i objektit të pastër dhe gati sipas kontratës çelës në dorë.',
          rooms: [
            { name: 'Banjo', status: 'Luks final', img: 'assets/images/tiles-bathroom.jpg' },
            { name: 'Dhomë Ndenjeje', status: 'Realizim premium', img: 'assets/images/living-after.jpg' },
            { name: 'Kuzhinë', status: 'Ishull mermeri & LED', img: 'assets/images/kitchen-after.jpg' },
            { name: 'Dhomë Gjumi', status: 'Komoditet i kompletuar', img: 'assets/images/bedroom-after.jpg' }
          ],
          points: [
            'Kontroll i detajuar i çdo skaji dhe fuge së bashku me pronarin',
            'Garanci me shkrim për qëndrueshmërinë dhe cilësinë e punimit',
            'Hapësira dorëzohet plotësisht e pastruar dhe gati për banim'
          ]
        }
      },
      staticGallery: [
        {
          badge: 'Çati & Rikonstruksion',
          cardTitle: 'Çati e Re & Konstruksion Çatie',
          title: 'Ndërtim i Çatisë së Re dhe Rikonstruksion i Plotë',
          desc: 'Realizim i plotë i konstruksionit të ri të çatisë: dru cilësor pishe, folie avull-lëshuese dhe hidroizoluese, tjegulla moderne antracit, dritare çatie dhe veshje llamarine me ulluqë.'
        },
        {
          badge: 'Qeramikë & Banjo',
          cardTitle: 'Banjo Master 120x60cm',
          title: 'Banjo Master me Qeramikë Mermeri Formati të Madh',
          desc: 'Realizim banjoje me qeramikë 120x60cm, nivelim pa shkallëzime, 45° gjerung në të gjitha skajet dhe nishe e integruar me dritë LED të fshehur.'
        },
        {
          badge: 'Gips Karton',
          cardTitle: 'Tavan Kaskadë me LED të Fshehur',
          title: 'Tavan Dekorativ Kaskadë LED & Mur Akustik TV',
          desc: 'Tavan i varur me gips karton Knauf me profile për dritë të ngrohtë indirekte LED dhe bllok elegant TV me shufra druri.'
        },
        {
          badge: 'Dysheme Vinili (LVT/SPC)',
          cardTitle: 'Dysheme Klik SPC Rezistente ndaj Ujit',
          title: 'Montim i Dyshemesë Premium Vinili SPC Rezistente ndaj Ujit',
          desc: 'Shtrim i gjeneratës së fundit të dyshemesë vinili SPC me distancues lazerikë dhe 100% stabilitet ndaj lagështisë për të gjithë banesën.'
        },
        {
          badge: 'Dysheme Druri',
          cardTitle: 'Parket Lisi Herringbone',
          title: 'Parket Natyral Lisi - Kockë Peshku (Herringbone)',
          desc: 'Shtrim preciz i parketit masiv të lisit në model kockë peshku me kalim të përsosur drejt dyshemesë qeramike.'
        },
        {
          badge: 'Rinovimi i Plotë',
          cardTitle: 'Dhomë Ndenjeje & Sallon',
          title: 'Dhomë Ndenjeje e Rinovuar Plotësisht',
          desc: 'Rinovimi i plotë çelës në dorë: dysheme të reja, tavane gipsi me ndriçim indirekt, qeramikë në pjesën e kuzhinës dhe lyerje finale.'
        },
        {
          badge: 'Para Rinovimit',
          cardTitle: 'Gjendja e Vrazhdë e Banjos',
          title: 'Banjo në fazën e vrazhdë të rrënimit & instalimeve',
          desc: 'E njëjta banjo para fillimit të rinovimit: qeramika e vjetër e hequr, përgatitje e instalimit të ujit dhe nishes së dushit para shtrimit me qeramikë të formatit të madh.'
        }
      ],
      inquiry: {
        missingFieldsAlert: 'Ju lutemi plotësoni fushat e detyrueshme (Emri dhe Telefoni) para se të dërgoni.',
        defaultCity: 'Shkup',
        defaultSpace: 'Banesë',
        defaultSqm: 'Përafërsisht',
        defaultServices: 'Kërkesë e përgjithshme për inspektim',
        greeting: 'Të nderuar ANTHRA,\nDo të doja të caktoj një inspektim në terren:',
        labelName: 'Emri',
        labelPhone: 'Telefoni',
        labelCity: 'Qyteti/Lokacioni',
        labelSpace: 'Objekti',
        labelServices: 'Shërbimet e nevojshme',
        labelNotes: 'Shënim',
        closing: 'Ju lutem për një përgjigje rreth terminit për inspektim.'
      }
    },

    en: {
      standardCategories: {
        roofs: 'Roofing & Renovation',
        tiles: 'Ceramics & Bathrooms',
        gypsum: 'Drywall & LED Ceilings',
        vinyl: 'Vinyl Flooring (LVT/SPC)',
        flooring: 'Wood Flooring & Parquet',
        renovation: 'Full Renovation'
      },
      defaultProjectTitle: 'ANTHRA Project',
      defaultProjectDesc: 'Professional craftsmanship delivered to the highest standard.',
      beforeAfterSlides: [
        {
          id: 0,
          name: 'Bathroom & Tiles',
          title: 'Bathroom with 120x60 ceramics, LED niche & concealed drain',
          beforeImg: 'assets/images/renovation-before.jpg',
          afterImg: 'assets/images/tiles-bathroom.jpg',
          beforeDetail: 'Raw state: old tiles stripped, exposed plumbing and debris',
          afterDetail: '120x60 Ceramics • LED Niche • 45° Mitered Edges',
          beforeLegend: '0% Raw Shell',
          afterLegend: '100% Final Luxury'
        },
        {
          id: 1,
          name: 'Living Room',
          title: 'Living room with multi-level Knauf LED ceiling & TV wall',
          beforeImg: 'assets/images/living-before.jpg',
          afterImg: 'assets/images/living-after.jpg',
          beforeDetail: 'Demolition, raw concrete slab and open electrical chases',
          afterDetail: 'Suspended Knauf ceiling with recessed LED • Wood slat TV panel',
          beforeLegend: '0% Concrete & Cables',
          afterLegend: '100% Premium Living Room'
        },
        {
          id: 2,
          name: 'Kitchen & Island',
          title: 'Modern kitchen with marble island & 120x60 porcelain tiles',
          beforeImg: 'assets/images/kitchen-before.jpg',
          afterImg: 'assets/images/kitchen-after.jpg',
          beforeDetail: 'Old cabinets removed, bare masonry and exposed pipes',
          afterDetail: 'Marble Island • 120x60 Granite Ceramics • Recessed LED',
          beforeLegend: '0% Stripped Space',
          afterLegend: '100% Modern Open Concept'
        },
        {
          id: 3,
          name: 'Bedroom & Floor',
          title: 'Bedroom with natural herringbone parquet & recessed curtain cove',
          beforeImg: 'assets/images/bedroom-before.jpg',
          afterImg: 'assets/images/bedroom-after.jpg',
          beforeDetail: 'Cracked concrete screed and subfloor primer preparation',
          afterDetail: 'Herringbone Parquet • 8cm White MDF Skirting • Laser Leveling',
          beforeLegend: '0% Uneven Concrete',
          afterLegend: '100% Precision Flooring'
        }
      ],
      stageData: {
        1: {
          title: 'Phase 1: On-Site Inspection, Demolition & Preparation',
          badge: 'Inspection & Prep',
          desc: 'Every great interior starts with exact laser geometry. We inspect on site, remove old finishes, check all floors and walls with professional laser levels under 1mm tolerance, and prepare the substrate across all 4 rooms.',
          rooms: [
            { name: 'Bathroom', status: 'Demolition & debris', img: 'assets/images/renovation-before.jpg' },
            { name: 'Living Room', status: 'Raw concrete & wiring', img: 'assets/images/living-before.jpg' },
            { name: 'Kitchen', status: 'Plumbing & masonry', img: 'assets/images/kitchen-before.jpg' },
            { name: 'Bedroom', status: 'Subfloor prep', img: 'assets/images/bedroom-before.jpg' }
          ],
          points: [
            'Laser verification of flat planes and true 90° corners',
            'Clean demolition and organized construction debris removal',
            'Waterproofing prep and primers for maximum adhesion'
          ]
        },
        2: {
          title: 'Phase 2: Drywall, Suspended Ceilings & Recessed LED',
          badge: 'Ceiling Architecture',
          desc: 'Construction of modern multi-level suspended ceilings with Knauf systems throughout the home. We integrate aluminum channels for indirect LED lighting, recessed curtain coves, and acoustic mineral-wool partitions.',
          rooms: [
            { name: 'Bathroom', status: 'Moisture-resistant board', img: 'assets/images/phase-drywall-bath.jpg' },
            { name: 'Living Room', status: 'Knauf multi-level ceiling', img: 'assets/images/gypsum-ceiling.jpg' },
            { name: 'Kitchen', status: 'LED range hood bulkhead', img: 'assets/images/phase-drywall-kitchen.jpg' },
            { name: 'Bedroom', status: 'Recessed curtain cove', img: 'assets/images/phase-drywall-bedroom.jpg' }
          ],
          points: [
            'Knauf aluminum framing with vibration-free anchor hangers',
            'Aluminum profiles for magnetic track rails and LED strips',
            'Mesh joint taping and Q4 skim finish with invisible seams'
          ]
        },
        3: {
          title: 'Phase 3: Large-Format Ceramics & Premium Vinyl Flooring',
          badge: 'Master Execution',
          desc: 'Installation of large-format ceramics (120x60 / 120x120) with diamond-cut 45° mitered edges in wet zones, paired with waterproof LVT/SPC vinyl and hardwood parquet with high acoustic insulation.',
          rooms: [
            { name: 'Bathroom', status: '120x60 tiles & miters', img: 'assets/images/phase-tiling-bath.jpg' },
            { name: 'Living Room', status: 'SPC vinyl installation', img: 'assets/images/flooring-vinyl.jpg' },
            { name: 'Kitchen', status: 'Porcelain floor tiling', img: 'assets/images/phase-tiling-kitchen.jpg' },
            { name: 'Bedroom', status: 'Herringbone parquet', img: 'assets/images/flooring-parquet.jpg' }
          ],
          points: [
            '45° mitered finish on all external tile corners with no plastic trims',
            'Waterproof SPC vinyl flooring – quiet, warm, ideal for kitchens & baths',
            'Laser leveling clips and stain-resistant 2-component epoxy grout'
          ]
        },
        4: {
          title: 'Phase 4: Final Luxury & Quality Inspection',
          badge: 'Your Space. Our Expertise.',
          desc: 'Final sanitary fixture installation, 8cm white MDF baseboards, lighting testing, and a thorough walkthrough handover of a spotless, turnkey space.',
          rooms: [
            { name: 'Bathroom', status: 'Final luxury finish', img: 'assets/images/tiles-bathroom.jpg' },
            { name: 'Living Room', status: 'Premium finish', img: 'assets/images/living-after.jpg' },
            { name: 'Kitchen', status: 'Marble island & LED', img: 'assets/images/kitchen-after.jpg' },
            { name: 'Bedroom', status: 'Complete comfort', img: 'assets/images/bedroom-after.jpg' }
          ],
          points: [
            'Detailed inspection of every edge and grout line with the homeowner',
            'Written warranty covering stability and workmanship quality',
            'Space handed over spotless and ready to move in'
          ]
        }
      },
      staticGallery: [
        {
          badge: 'Roofing & Renovation',
          cardTitle: 'New Roof & Timber Structure',
          title: 'New Roof Construction & Complete Reconstruction',
          desc: 'Complete new roof build: seasoned timber framing, breathable waterproof membrane, modern anthracite clay tiles, roof windows, metal flashing, and gutters.'
        },
        {
          badge: 'Ceramics & Bathrooms',
          cardTitle: 'Master Bathroom 120x60cm',
          title: 'Master Bathroom with Large-Format Marble Ceramics',
          desc: 'Bathroom finished with 120x60cm tiles, lippage-free leveling, 45° mitered edges on all corners, and a recessed shower niche with hidden LED light.'
        },
        {
          badge: 'Drywall',
          cardTitle: 'Multi-Level Recessed LED Ceiling',
          title: 'Decorative Multi-Level LED Ceiling & Acoustic TV Wall',
          desc: 'Knauf suspended drywall ceiling with warm indirect LED profiles and a sleek wooden slat TV feature wall.'
        },
        {
          badge: 'Vinyl Flooring (LVT/SPC)',
          cardTitle: 'Waterproof SPC Click Floor',
          title: 'Premium Waterproof SPC Vinyl Flooring Installation',
          desc: 'Next-generation waterproof SPC vinyl flooring installed with laser alignment and 100% moisture stability throughout the apartment.'
        },
        {
          badge: 'Wood Flooring',
          cardTitle: 'Oak Herringbone Parquet',
          title: 'Natural Oak Parquet - Herringbone Pattern',
          desc: 'Precision installation of solid oak parquet in a herringbone pattern with a flush transition into ceramic floor tiles.'
        },
        {
          badge: 'Full Renovation',
          cardTitle: 'Living Room & Lounge',
          title: 'Completely Renovated Living Space',
          desc: 'Full turnkey renovation: new flooring, suspended drywall ceilings with indirect lighting, kitchen ceramics, and fine paint finish.'
        },
        {
          badge: 'Before Renovation',
          cardTitle: 'Raw Bathroom Demolition State',
          title: 'Bathroom in Raw Demolition & Plumbing Stage',
          desc: 'The same bathroom before renovation: old tiles removed, new plumbing lines and shower niche framed prior to large-format ceramic installation.'
        }
      ],
      inquiry: {
        missingFieldsAlert: 'Please fill in the required fields (Name and Phone) before sending.',
        defaultCity: 'Skopje',
        defaultSpace: 'Apartment',
        defaultSqm: 'Approx.',
        defaultServices: 'General inspection request',
        greeting: 'Hello ANTHRA,\nI would like to book an on-site inspection:',
        labelName: 'Name',
        labelPhone: 'Phone',
        labelCity: 'City/Location',
        labelSpace: 'Property',
        labelServices: 'Needed services',
        labelNotes: 'Notes',
        closing: 'Please get back to me with available inspection times.'
      }
    }
  };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlLang = (params.get('lang') || '').toLowerCase();
      if (SUPPORTED_LANGS.includes(urlLang)) {
        localStorage.setItem(STORAGE_KEY, urlLang);
        return urlLang;
      }
      const saved = (localStorage.getItem(STORAGE_KEY) || '').toLowerCase();
      if (SUPPORTED_LANGS.includes(saved)) return saved;
    } catch (e) {}
    return 'mk';
  }

  let currentLang = detectInitialLang();

  function t(key) {
    const dict = translations[currentLang] || translations.mk;
    return dict[key] !== undefined ? dict[key] : (translations.mk[key] || key);
  }

  function applyTranslations() {
    document.documentElement.lang = currentLang;

    // Document title & meta description
    document.title = t('meta_title');
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', t('meta_desc'));

    // Plain text elements
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (key) el.textContent = t(key);
    });

    // Rich HTML elements
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const key = el.getAttribute('data-i18n-html');
      if (key) el.innerHTML = t(key);
    });

    // Placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (key) el.setAttribute('placeholder', t(key));
    });

    // Input values (checkboxes / radios)
    document.querySelectorAll('[data-i18n-value]').forEach(el => {
      const key = el.getAttribute('data-i18n-value');
      if (key) el.value = t(key);
    });

    // Static gallery cards (title, desc, badge, card title)
    const staticItems = (structuredData[currentLang] || structuredData.mk).staticGallery;
    document.querySelectorAll('.gallery-item[data-static-index]').forEach(el => {
      const idx = parseInt(el.getAttribute('data-static-index'), 10);
      const itemData = staticItems[idx];
      if (!itemData) return;
      el.dataset.title = itemData.title;
      el.dataset.desc = itemData.desc;
      const badgeEl = el.querySelector('.static-gal-badge');
      const titleEl = el.querySelector('.static-gal-title');
      if (badgeEl) badgeEl.textContent = itemData.badge;
      if (titleEl) titleEl.textContent = itemData.cardTitle;
    });

    // Update dynamic gallery items' category badge & "click for details" text
    const stdCats = (structuredData[currentLang] || structuredData.mk).standardCategories;
    document.querySelectorAll('.gallery-item.dynamic-item').forEach(el => {
      const cat = el.dataset.category;
      const badgeEl = el.querySelector('.dynamic-gal-badge');
      if (badgeEl && cat && stdCats[cat]) {
        badgeEl.textContent = stdCats[cat];
      }
      const clickEl = el.querySelector('.dynamic-gal-click');
      if (clickEl) clickEl.textContent = t('gal_click_detail');
    });

    // Update language switcher active states
    document.querySelectorAll('.lang-btn').forEach(btn => {
      const isActive = btn.getAttribute('data-lang') === currentLang;
      if (isActive) {
        btn.classList.add('bg-[#E5252A]', 'text-white', 'font-bold');
        btn.classList.remove('text-zinc-400', 'hover:text-white', 'font-semibold');
        btn.setAttribute('aria-pressed', 'true');
      } else {
        btn.classList.remove('bg-[#E5252A]', 'text-white', 'font-bold');
        btn.classList.add('text-zinc-400', 'hover:text-white', 'font-semibold');
        btn.setAttribute('aria-pressed', 'false');
      }
    });
  }

  function setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang)) return;
    currentLang = lang;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    applyTranslations();
    window.dispatchEvent(new CustomEvent('anthra:langchange', { detail: { lang } }));
  }

  window.AnthraI18n = {
    getLang: () => currentLang,
    setLang,
    t,
    getData: () => structuredData[currentLang] || structuredData.mk,
    applyTranslations
  };

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang');
        if (lang) setLang(lang);
      });
    });
    applyTranslations();
  });
})();
