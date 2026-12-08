// Localized summaries for the editorial sections that postdate the base catalogs.
const rows = {
  'zh-TW': [
    '黃鶴樓的鄉愁、晴川閣的江景、古琴臺的知音故事，串起江城的詩意。','從武昌首義到武漢長江大橋，看看武漢人如何走出關鍵的一步。','從一碗熱乾麵到吉慶街的夜燈，在街巷裡感受武漢人的日常。','循著光纖、晶片與共創社區，看看新的想法如何在武漢成形。',
    '用三鎮、歷史、景點與美食介紹武漢，並標明可查閱的資料來源。','介紹智民里與光谷，區分現有設施與規劃，說明參與方式。','依遊玩時段、住宿、同行者與預算安排交通和休息，並能因應天氣調整。','介紹 SPU 與個人獨立參賽規則，準備專案簡介、完整展示影片與 SAIG 標籤。',
    'Mark 印把荊楚文物的故事做成能和人對話的 AI 明信片。','認識羅弼文及團隊從技術嘗試走向產品的故事。','認識江岸智民里與光谷創新天地，查閱參訪與參與方式。',
  ],
  ja: [
    '黄鶴楼の詩、晴川閣の川景色、古琴台の知音の物語から、武漢の文化をたどります。','武昌起義から武漢長江大橋まで。この街の人々が踏み出した一歩をたどります。','熱乾麺の朝食から吉慶街の夜灯りまで、路地で武漢の日常に出会います。','光ファイバー、半導体、共創コミュニティ。武漢で新しいアイデアが形になる過程を見てみましょう。',
    '武漢三鎮の歴史、観光地と食文化を具体的に伝え、確認できる出典を示します。','智民里と光谷の拠点を紹介し、既存の施設と計画を分け、参加方法を案内します。','期間・宿泊先・同行者・予算に合わせて移動と休憩を計画し、天候に応じて調整します。','SPU と個人参加の規則を説明し、企画概要、デモ動画の全編、SAIG タグを案内します。',
    'Markyin は楚の文物の物語を、会話できる AI ポストカードにしました。','羅弼文とチームが技術の試行錯誤から製品を作るまでの歩みを紹介します。','江岸の智民里と光谷創新天地の拠点、見学の確認先と参加方法を紹介します。',
  ],
  ko: [
    '황학루의 시와 청천각의 강 풍경, 고금대의 이야기를 따라 우한을 만납니다.','우창 봉기부터 우한 장강대교까지, 도시를 바꾼 첫걸음을 돌아봅니다.','열건면으로 여는 아침과 지칭제의 밤 풍경에서 우한의 일상을 만납니다.','광섬유, 반도체, 창작 커뮤니티를 통해 우한에서 새로운 생각이 실현되는 과정을 살펴봅니다.',
    '우한의 세 지역, 역사, 관광지와 음식을 소개하고 확인할 수 있는 출처를 제공합니다.','즈민리와 광구를 소개하고 현재 시설과 계획을 구분해 참여 방법을 안내합니다.','일정, 숙소, 동행과 예산에 맞춰 교통과 휴식을 계획하고 날씨에 따라 조정합니다.','SPU와 개인 참가 규정을 설명하고 프로젝트 개요, 전체 시연 영상과 SAIG 태그를 안내합니다.',
    'Markyin은 초나라 유물의 이야기를 대화형 AI 엽서로 전합니다.','뤄비원과 팀이 기술 실험을 실제 제품으로 발전시킨 이야기를 만납니다.','장안 즈민리와 광구 혁신 공간의 방문과 참여 방법을 알아봅니다.',
  ],
  fr: [
    'Des vers de la tour de la Grue jaune aux rives de Qingchuan et aux récits de Guqin, découvrez Wuhan en poésie.','Du soulèvement de Wuchang au pont sur le Yangtsé, suivez les décisions qui ont changé la ville.','Des nouilles du petit déjeuner aux lumières de Jiqing, découvrez la ville au rythme de ses rues.','Fibres optiques, puces et projets collectifs : voyez comment de nouvelles idées prennent forme à Wuhan.',
    'Présentez les trois villes, leur histoire, leurs lieux et leur cuisine, avec des sources consultables.','Présentez Zhiminli et la Vallée optique, distinguez les sites existants des projets et indiquez comment participer.','Adaptez transport et pauses à la durée, au logement, au groupe, au budget et à la météo.','Expliquez le SPU et les règles de participation individuelle : résumé, vidéo de démonstration complète et tag SAIG.',
    'Markyin transforme le patrimoine du royaume de Chu en cartes postales avec lesquelles on peut dialoguer.','Suivez le parcours de Luo Biwen et de son équipe, des essais techniques aux produits.','Découvrez les sites de Zhiminli et de la Vallée optique, ainsi que les modalités de visite et de participation.',
  ],
  de: [
    'Entdecke Wuhans Poesie am Gelben Kranichturm, am Qingchuan-Pavillon und in den Geschichten der Guqin-Terrasse.','Vom Wuchang-Aufstand bis zur Jangtse-Brücke: Entdecke die Schritte, die Wuhan verändert haben.','Von Frühstücksnudeln bis zu den Lichtern der Jiqing-Straße: Erlebe Wuhans Alltag.','Glasfaser, Chips und gemeinsame Projekte zeigen, wie neue Ideen in Wuhan Gestalt annehmen.',
    'Stelle die drei Stadtteile, ihre Geschichte, Sehenswürdigkeiten und Küche mit nachprüfbaren Quellen vor.','Erkläre die Standorte Zhiminli und Optics Valley, unterscheide bestehende Angebote von Plänen und zeige, wie man mitmacht.','Plane Verkehr und Pausen nach Dauer, Unterkunft, Begleitung, Budget und Wetter.','Erkläre SPU und die Einzelteilnahme: Projektbeschreibung, vollständiges Demovideo und SAIG-Tag.',
    'Markyin macht Geschichten über Chu-Kulturgüter als KI-Postkarten erlebbar.','Lerne Luo Biwen und sein Team kennen: von technischen Versuchen zu echten Produkten.','Entdecke Zhiminli und Optics Valley und erfahre, wie du sie besuchen oder mitmachen kannst.',
  ],
  es: [
    'Sigue la poesía de la Torre de la Grulla Amarilla y las historias que guardan las orillas de Wuhan.','Del levantamiento de Wuchang al puente sobre el Yangtsé, sigue los pasos que cambiaron la ciudad.','De los fideos del desayuno a las luces de Jiqing: así se vive el día a día en Wuhan.','Fibra óptica, chips y proyectos en común: descubre cómo toman forma las ideas en Wuhan.',
    'Presenta las tres ciudades, su historia, sus lugares y su gastronomía con fuentes consultables.','Explica Zhiminli y el Valle Óptico, distingue lo existente de lo planeado e indica cómo participar.','Adapta el transporte y los descansos a la duración, el alojamiento, la compañía, el presupuesto y el clima.','Explica el SPU y la participación individual: resumen, vídeo de demostración completo y etiqueta SAIG.',
    'Markyin transforma relatos del patrimonio de Chu en postales con IA que conversan.','Conoce a Luo Biwen y su equipo, desde sus primeros ensayos hasta sus productos.','Descubre Zhiminli y el Valle Óptico, y cómo informarte para visitar o participar.',
  ],
  pt: [
    'Siga os versos da Torre do Grou Amarelo e as histórias guardadas nas margens de Wuhan.','Da revolta de Wuchang à ponte sobre o Yangtzé, acompanhe os passos que mudaram Wuhan.','Do macarrão do café da manhã às luzes de Jiqing, descubra o cotidiano de Wuhan.','Fibra óptica, chips e projetos coletivos: veja como novas ideias ganham forma em Wuhan.',
    'Apresente as três cidades, sua história, atrações e culinária com fontes consultáveis.','Apresente Zhiminli e o Vale Óptico, diferencie instalações existentes de projetos e explique como participar.','Adapte transporte e pausas à duração, hospedagem, companhia, orçamento e clima.','Explique o SPU e as regras de participação individual: resumo, vídeo demonstrativo completo e tag SAIG.',
    'A Markyin transforma histórias do patrimônio de Chu em cartões-postais interativos com IA.','Conheça Luo Biwen e sua equipe, dos experimentos técnicos aos produtos.','Conheça Zhiminli e o Vale Óptico e saiba como confirmar visitas e participar.',
  ],
  it: [
    'Segui i versi della Torre della Gru Gialla e le storie custodite lungo le rive di Wuhan.','Dalla rivolta di Wuchang al ponte sullo Yangtze, ripercorri i passi che hanno cambiato la città.','Dai noodles a colazione alle luci di Jiqing, scopri la Wuhan di tutti i giorni.','Fibre ottiche, chip e progetti condivisi: scopri come nascono nuove idee a Wuhan.',
    'Presenta le tre città, la storia, i luoghi e la cucina con fonti consultabili.','Presenta Zhiminli e la Valle Ottica, distingui strutture esistenti e progetti e spiega come partecipare.','Adatta trasporti e soste a durata, alloggio, compagnia, budget e meteo.','Spiega SPU e partecipazione individuale: sintesi, video dimostrativo integrale e tag SAIG.',
    'Markyin racconta il patrimonio di Chu attraverso cartoline interattive con IA.','Scopri Luo Biwen e la sua squadra, dagli esperimenti tecnici ai prodotti.','Scopri Zhiminli e la Valle Ottica e informati su visite e partecipazione.',
  ],
  ru: [
    'От стихов о башне Жёлтого журавля до историй на берегу: откройте поэтический Ухань.','От Учанского восстания до моста через Янцзы: шаги, изменившие город.','Утренняя лапша и вечерние огни улицы Цзицин расскажут о повседневном Ухане.','Оптоволокно, чипы и совместные проекты: узнайте, как в Ухане воплощаются идеи.',
    'Расскажите о трёх частях города, истории, достопримечательностях и кухне со ссылками на источники.','Представьте Чжиминьли и Оптическую долину, отличая действующие площадки от планов, и объясните, как присоединиться.','Подберите транспорт и паузы с учётом срока, жилья, спутников, бюджета и погоды.','Объясните SPU и правила индивидуального участия: описание, полное демовидео и тег SAIG.',
    'Markyin превращает истории наследия Чу в интерактивные открытки с ИИ.','Узнайте, как Ло Бивэнь и его команда прошли путь от экспериментов до продуктов.','Познакомьтесь с Чжиминьли и Оптической долиной, узнайте о посещениях и участии.',
  ],
  ar: [
    'تتبع أشعار برج الكركي الأصفر وحكايات ضفاف النهر لتتعرف إلى ووهان.','من انتفاضة ووتشانغ إلى جسر اليانغتسي، تعرف إلى الخطوات التي غيّرت المدينة.','من وجبة المعكرونة صباحًا إلى أضواء شارع جيتشينغ: لحظات من حياة ووهان اليومية.','الألياف الضوئية والرقائق والمشاريع المشتركة: هكذا تتجسد الأفكار الجديدة في ووهان.',
    'عرّف بالمدن الثلاث وتاريخها ومعالمها ومأكولاتها، مع مصادر يمكن الرجوع إليها.','قدّم تشيمينلي ووادي البصريات، وميّز بين المرافق القائمة والمخطط لها وبيّن كيفية المشاركة.','رتّب التنقل والراحة حسب المدة والإقامة والرفقة والميزانية والطقس.','اشرح مفهوم SPU وقواعد المشاركة الفردية: ملخص المشروع والفيديو التوضيحي الكامل ووسم SAIG.',
    'يحوّل Markyin حكايات تراث تشو إلى بطاقات تفاعلية بالذكاء الاصطناعي.','تعرّف إلى لوو بيوين وفريقه ورحلتهم من التجارب إلى المنتجات.','اكتشف تشيمينلي ووادي البصريات وطرق الاستفسار عن الزيارة والمشاركة.',
  ],
  hi: [
    'पीली सारस मीनार की कविता और नदी किनारे की कहानियों से वुहान को जानें।','वूचांग विद्रोह से यांग्त्से पुल तक, शहर को बदलने वाले कदमों की कहानी।','सुबह के नूडल्स से जीछिंग की शाम तक, वुहान की रोज़मर्रा की ज़िंदगी देखें।','ऑप्टिकल फ़ाइबर, चिप और साझा परियोजनाएँ दिखाती हैं कि वुहान में विचार कैसे साकार होते हैं।',
    'तीनों नगरों का इतिहास, प्रमुख स्थल और खाना बताएँ और जाँचने योग्य स्रोत दें।','झिमिनली और ऑप्टिक्स वैली का परिचय दें, मौजूदा सुविधाओं और योजनाओं का फ़र्क बताएँ और भागीदारी समझाएँ।','अवधि, ठहरने की जगह, साथी, बजट और मौसम के अनुसार यात्रा और आराम तय करें।','SPU और व्यक्तिगत भागीदारी के नियम समझाएँ: सारांश, पूरा डेमो वीडियो और SAIG टैग।',
    'Markyin चू की विरासत की कहानियों को संवाद करने वाले AI पोस्टकार्ड में बदलता है।','लुओ बिवेन और उनकी टीम का प्रयोगों से उत्पादों तक का सफ़र जानें।','झिमिनली और ऑप्टिक्स वैली को जानें और वहाँ जाने या जुड़ने का तरीका देखें।',
  ],
  id: [
    'Telusuri puisi Menara Bangau Kuning dan kisah di tepian sungai untuk mengenal Wuhan.','Dari Pemberontakan Wuchang hingga jembatan Sungai Yangtze, ikuti langkah yang mengubah kota.','Dari mi untuk sarapan hingga lampu malam Jalan Jiqing, rasakan keseharian Wuhan.','Serat optik, cip, dan proyek kolaboratif menunjukkan bagaimana ide lahir di Wuhan.',
    'Perkenalkan tiga kota, sejarah, tempat, dan kulinernya dengan sumber yang dapat diperiksa.','Perkenalkan Zhiminli dan Optics Valley, bedakan fasilitas yang ada dan rencana, lalu jelaskan cara ikut serta.','Atur transportasi dan jeda sesuai durasi, penginapan, teman, anggaran, dan cuaca.','Jelaskan SPU dan aturan peserta perorangan: ringkasan, video demo lengkap, dan tag SAIG.',
    'Markyin menyampaikan kisah warisan Chu lewat kartu pos AI interaktif.','Kenali Luo Biwen dan timnya, dari eksperimen teknologi hingga produk nyata.','Kenali Zhiminli dan Optics Valley, termasuk cara berkunjung dan berpartisipasi.',
  ],
  th: [
    'รู้จักอู่ฮั่นผ่านบทกวีหอนกกระเรียนเหลืองและเรื่องเล่าริมแม่น้ำ','จากการลุกฮืออู่ชางถึงสะพานแยงซี ติดตามก้าวสำคัญที่เปลี่ยนเมือง','จากบะหมี่ยามเช้าถึงแสงไฟถนนจี๋ชิ่ง สัมผัสชีวิตประจำวันของอู่ฮั่น','ใยแก้วนำแสง ชิป และโครงการร่วมสร้าง เผยให้เห็นว่าไอเดียใหม่เกิดขึ้นอย่างไรในอู่ฮั่น',
    'แนะนำสามเมือง ประวัติศาสตร์ สถานที่ และอาหาร พร้อมแหล่งข้อมูลที่ตรวจสอบได้','แนะนำจื้อหมินหลี่และออปติกส์แวลลีย์ แยกสิ่งที่เปิดใช้แล้วออกจากแผน และบอกวิธีเข้าร่วม','จัดการเดินทางและเวลาพักตามระยะเวลา ที่พัก ผู้ร่วมทาง งบประมาณ และอากาศ','อธิบาย SPU และกติกาสมัครรายบุคคล: สรุปโครงการ วิดีโอสาธิตฉบับเต็ม และแท็ก SAIG',
    'Markyin ถ่ายทอดเรื่องราวมรดกของแคว้นฉู่ผ่านโปสต์การ์ด AI ที่สนทนาได้','รู้จักหลัวปี้เหวินกับทีม ตั้งแต่การทดลองจนถึงผลิตภัณฑ์จริง','รู้จักจื้อหมินหลี่และออปติกส์แวลลีย์ พร้อมวิธีสอบถามการเยี่ยมชมและเข้าร่วม',
  ],
  vi: [
    'Khám phá Vũ Hán qua thơ ở lầu Hoàng Hạc và những câu chuyện bên bờ sông.','Từ khởi nghĩa Vũ Xương đến cầu Trường Giang, theo dấu những bước đi làm đổi thay thành phố.','Từ bát mì buổi sáng tới ánh đèn phố Cát Khánh, cảm nhận đời thường Vũ Hán.','Cáp quang, chip và dự án chung cho thấy ý tưởng mới thành hình thế nào ở Vũ Hán.',
    'Giới thiệu ba đô thị, lịch sử, địa danh và ẩm thực với nguồn có thể kiểm tra.','Giới thiệu Trí Dân Lý và Thung lũng Quang học, phân biệt cơ sở hiện có và kế hoạch, hướng dẫn tham gia.','Sắp xếp di chuyển và nghỉ ngơi theo thời gian, chỗ ở, bạn đồng hành, ngân sách và thời tiết.','Giải thích SPU và quy định thi cá nhân: tóm tắt dự án, video demo đầy đủ và thẻ SAIG.',
    'Markyin kể chuyện di sản nước Sở qua bưu thiếp AI tương tác.','Tìm hiểu La Bật Văn và nhóm của ông, từ thử nghiệm công nghệ đến sản phẩm thật.','Tìm hiểu Trí Dân Lý và Thung lũng Quang học, cũng như cách hỏi thông tin tham quan và tham gia.',
  ],
};

export function editorialCopy(locale) {
  const values = rows[locale];
  return values ? {stories: values.slice(0, 4), missions: values.slice(4, 8), projects: values.slice(8, 11)} : null;
}

const utilityKeys = [
  '停止','声音设置','语速','朗读新回答','重听本段','暂停讲解','继续讲解',
  '听本区开场','退出小豚讲解','问问小豚，或者让她接着讲…','在听你说',
  '准备声音中','正在为你讲解','讲解已暂停','查阅资料中','天气预览',
  '晴天','雨天','雪天','记住我的喜欢','怎么去','小豚叮嘱','游玩建议','收进我的漫游','已收进漫游',
  '展开展示','收起展示','声音不可用','展开展示说明','准备和你见面',
];
const utility = {
 'zh-TW':'停止|聲音設定|語速|朗讀新回答|重聽本段|暫停講解|繼續講解|聽本區開場|退出小豚講解|問問小豚，或請她接著講…|在聽你說|準備聲音中|正在為你講解|講解已暫停|查閱資料中|天氣預覽|晴天|雨天|雪天|記住我的喜好|怎麼去|小豚叮嚀|遊玩建議|收進我的漫遊|已收進漫遊|展開|收起|無法播放聲音|展開說明|準備和你見面',
 en:'Stop|Voice settings|Speed|Read new answers aloud|Replay|Pause narration|Resume narration|Play introduction|Close Xiaotun’s guide|Ask Xiaotun a question or ask her to continue…|Listening|Preparing audio|Speaking|Narration paused|Checking sources|Weather preview|Sunny|Rainy|Snowy|Remember my preferences|Getting there|Xiaotun’s tip|Trip ideas|Save to my trip|Saved to my trip|Expand|Collapse|Audio unavailable|Show details|Getting ready',
 ja:'停止|音声設定|読み上げ速度|新しい回答を読み上げる|もう一度聞く|ガイドを一時停止|ガイドを再開|このテーマの紹介を聞く|小豚のガイドを閉じる|小豚に質問したり、続きを聞いたりできます…|お話を聞いています|音声を準備しています|ガイド中|一時停止中|資料を確認しています|天気プレビュー|晴れ|雨|雪|好みを記憶する|アクセス|小豚からのひとこと|お出かけのヒント|旅に保存する|旅に保存済み|開く|閉じる|音声を再生できません|詳細を開く|準備中',
 ko:'중지|음성 설정|말하기 속도|새 답변 읽기|다시 듣기|설명 일시 정지|설명 계속|소개 듣기|샤오툰 가이드 닫기|샤오툰에게 질문하거나 이야기를 이어 달라고 하세요…|듣고 있어요|음성 준비 중|설명 중|설명 일시 정지됨|자료 확인 중|날씨 미리 보기|맑음|비|눈|내 선호 기억하기|가는 방법|샤오툰의 팁|여행 아이디어|내 여행에 저장|내 여행에 저장됨|펼치기|접기|음성을 재생할 수 없어요|자세히 보기|준비 중',
 fr:'Arrêter|Paramètres de la voix|Vitesse|Lire les nouvelles réponses|Réécouter|Mettre en pause|Reprendre la narration|Écouter l’introduction|Fermer le guide de Xiaotun|Posez une question à Xiaotun…|À votre écoute|Préparation de l’audio|Narration en cours|Narration en pause|Vérification des sources|Aperçu météo|Soleil|Pluie|Neige|Mémoriser mes préférences|S’y rendre|Conseil de Xiaotun|Idées de sortie|Enregistrer pour mon voyage|Enregistré pour mon voyage|Déplier|Replier|Audio indisponible|Afficher les détails|Préparation',
 de:'Stopp|Spracheinstellungen|Geschwindigkeit|Neue Antworten vorlesen|Noch einmal hören|Wiedergabe pausieren|Wiedergabe fortsetzen|Einführung anhören|Xiaotuns Rundgang schließen|Frag Xiaotun oder bitte sie weiterzuerzählen…|Ich höre zu|Audio wird vorbereitet|Wiedergabe läuft|Wiedergabe pausiert|Quellen werden geprüft|Wettervorschau|Sonne|Regen|Schnee|Meine Vorlieben merken|Anreise|Xiaotuns Tipp|Ausflugsideen|Für meine Reise speichern|Für meine Reise gespeichert|Ausklappen|Einklappen|Audio nicht verfügbar|Details anzeigen|Wird vorbereitet',
 es:'Detener|Ajustes de voz|Velocidad|Leer las respuestas nuevas|Volver a escuchar|Pausar narración|Reanudar narración|Escuchar introducción|Cerrar la guía de Xiaotun|Pregúntale algo a Xiaotun o pídele que continúe…|Te escucho|Preparando el audio|Narración en curso|Narración en pausa|Consultando fuentes|Vista previa del tiempo|Sol|Lluvia|Nieve|Recordar mis preferencias|Cómo llegar|Consejo de Xiaotun|Ideas de viaje|Guardar para mi viaje|Guardado para mi viaje|Expandir|Contraer|Audio no disponible|Ver detalles|Preparando',
 pt:'Parar|Configurações de voz|Velocidade|Ler novas respostas em voz alta|Ouvir novamente|Pausar narração|Retomar narração|Ouvir a introdução|Fechar o guia da Xiaotun|Faça uma pergunta à Xiaotun ou peça para ela continuar…|Estou ouvindo|Preparando áudio|Narração em andamento|Narração pausada|Consultando fontes|Prévia do clima|Sol|Chuva|Neve|Lembrar minhas preferências|Como chegar|Dica da Xiaotun|Ideias de passeio|Salvar na minha viagem|Salvo na minha viagem|Expandir|Recolher|Áudio indisponível|Mostrar detalhes|Preparando',
 it:'Ferma|Impostazioni della voce|Velocità|Leggi le nuove risposte|Riascolta|Metti in pausa|Riprendi la narrazione|Ascolta l’introduzione|Chiudi la guida di Xiaotun|Fai una domanda a Xiaotun o chiedile di continuare…|Ti ascolto|Preparazione dell’audio|Narrazione in corso|Narrazione in pausa|Consultazione delle fonti|Anteprima meteo|Sole|Pioggia|Neve|Ricorda le mie preferenze|Come arrivare|Consiglio di Xiaotun|Idee per una gita|Salva per il mio viaggio|Salvato per il mio viaggio|Espandi|Comprimi|Audio non disponibile|Mostra i dettagli|Preparazione',
 ru:'Остановить|Настройки голоса|Скорость|Читать новые ответы вслух|Прослушать повторно|Приостановить рассказ|Продолжить рассказ|Прослушать вступление|Закрыть гида Сяотун|Задайте Сяотун вопрос или попросите продолжить…|Слушаю вас|Подготовка звука|Идёт рассказ|Рассказ приостановлен|Проверка источников|Варианты погоды|Солнечно|Дождь|Снег|Запомнить мои предпочтения|Как добраться|Совет Сяотун|Идеи для поездки|Сохранить для моей поездки|Сохранено для моей поездки|Развернуть|Свернуть|Звук недоступен|Показать подробности|Подготовка',
 ar:'إيقاف|إعدادات الصوت|السرعة|اقرأ الردود الجديدة بصوت عالٍ|استمع مجددًا|أوقف السرد مؤقتًا|تابع السرد|استمع إلى المقدمة|أغلق دليل شياوتون|اسأل شياوتون أو اطلب منها المتابعة…|أستمع إليك|جارٍ إعداد الصوت|السرد جارٍ|السرد متوقف مؤقتًا|جارٍ مراجعة المصادر|معاينة الطقس|مشمس|ممطر|مثلج|تذكّر تفضيلاتي|طريقة الوصول|نصيحة شياوتون|أفكار للرحلة|احفظ لرحلتي|حُفظ لرحلتي|توسيع|طي|الصوت غير متاح|اعرض التفاصيل|جارٍ الاستعداد',
 hi:'रोकें|आवाज़ की सेटिंग|गति|नए जवाब पढ़कर सुनाएँ|फिर सुनें|वाचन रोकें|वाचन जारी रखें|परिचय सुनें|श्याओतुन की गाइड बंद करें|श्याओतुन से पूछें या आगे बताने को कहें…|सुन रही हूँ|आवाज़ तैयार हो रही है|वाचन जारी है|वाचन रुका है|स्रोत देख रही हूँ|मौसम का पूर्वावलोकन|धूप|बारिश|बर्फ़|मेरी पसंद याद रखें|कैसे पहुँचें|श्याओतुन की सलाह|घूमने के सुझाव|मेरी यात्रा में सहेजें|यात्रा में सहेजा गया|खोलें|समेटें|आवाज़ उपलब्ध नहीं है|विवरण देखें|तैयारी जारी है',
 id:'Hentikan|Pengaturan suara|Kecepatan|Bacakan jawaban baru|Dengarkan lagi|Jeda narasi|Lanjutkan narasi|Dengarkan pengantar|Tutup panduan Xiaotun|Tanya Xiaotun atau minta dia melanjutkan…|Saya mendengarkan|Menyiapkan audio|Sedang bercerita|Narasi dijeda|Memeriksa sumber|Pratinjau cuaca|Cerah|Hujan|Salju|Ingat preferensi saya|Cara menuju lokasi|Tips dari Xiaotun|Ide jalan-jalan|Simpan ke perjalanan saya|Tersimpan ke perjalanan saya|Perluas|Ciutkan|Audio tidak tersedia|Lihat detail|Sedang bersiap',
 th:'หยุด|ตั้งค่าเสียง|ความเร็ว|อ่านคำตอบใหม่ให้ฟัง|ฟังอีกครั้ง|พักการบรรยาย|บรรยายต่อ|ฟังคำแนะนำ|ปิดไกด์เสี่ยวถุน|ถามเสี่ยวถุนหรือขอให้เล่าต่อได้…|กำลังฟังคุณ|กำลังเตรียมเสียง|กำลังบรรยาย|พักการบรรยายแล้ว|กำลังตรวจสอบแหล่งข้อมูล|ตัวอย่างสภาพอากาศ|แดดออก|ฝนตก|หิมะตก|จดจำความชอบของฉัน|การเดินทาง|คำแนะนำจากเสี่ยวถุน|ไอเดียเที่ยว|บันทึกไว้ในทริป|บันทึกไว้ในทริปแล้ว|ขยาย|ย่อ|ไม่มีเสียงให้เล่น|แสดงรายละเอียด|กำลังเตรียมตัว',
 vi:'Dừng|Cài đặt giọng nói|Tốc độ|Đọc to câu trả lời mới|Nghe lại|Tạm dừng thuyết minh|Tiếp tục thuyết minh|Nghe giới thiệu|Đóng hướng dẫn của Tiểu Đồn|Hỏi Tiểu Đồn hoặc bảo cô ấy kể tiếp…|Đang lắng nghe|Đang chuẩn bị âm thanh|Đang thuyết minh|Đã tạm dừng thuyết minh|Đang tra cứu nguồn|Xem trước thời tiết|Trời nắng|Trời mưa|Có tuyết|Ghi nhớ sở thích của tôi|Cách đi|Mẹo từ Tiểu Đồn|Gợi ý đi chơi|Lưu vào chuyến đi|Đã lưu vào chuyến đi|Mở rộng|Thu gọn|Không có âm thanh|Xem chi tiết|Đang chuẩn bị',
};
const utilityMap = new Map(utilityKeys.map((key, i) => [key, i]));
const utilityRows = Object.fromEntries(Object.entries(utility).map(([locale, row]) => [locale, row.split('|')]));
export function localizedUtility(locale, key) { return utilityRows[locale]?.[utilityMap.get(key)]; }
export const localizedUtilityKeys = Object.freeze(utilityKeys);
