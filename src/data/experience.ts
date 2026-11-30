import type { Localized } from '@/data/localized';

export type ExperienceKind = 'internship' | 'job' | 'contract';

export type ExperienceEntry = {
  id: string;
  kind: ExperienceKind;
  company: Localized<string>;
  role: Localized<string>;
  /** `YYYY-MM`. Used for ordering and for the displayed date range. */
  start: string;
  /** `YYYY-MM`, or omitted while the role is ongoing. */
  end?: string;
  /** One or two sentences, shown on the home page. */
  summary: Localized<string>;
  /** Full account, shown on the About page. One item renders as a paragraph, several as a list. */
  details: Localized<string[]>;
  /** Supervisor or team, shown next to the dates. */
  note?: Localized<string>;
  /** Case study that this role produced, if any. */
  projectSlug?: string;
};

// Any order; sortedExperience() orders by start date. Adding a role here updates the
// home page, the About page and the internship count automatically.
export const experience: ExperienceEntry[] = [
  {
    id: 'sa-tech',
    kind: 'internship',
    company: { en: 'SA Yazılım', tr: 'SA Yazılım' },
    role: {
      en: 'Software Developer Intern',
      tr: 'Yazılım Geliştirici Stajyeri',
    },
    start: '2025-02',
    end: '2025-06',
    note: { en: 'Kayseri Teknopark', tr: 'Kayseri Teknopark' },
    summary: {
      en: 'Worked on the frontend, backend, and admin panels of mobile and web apps for courier and restaurant operations, featuring live tracking, REST APIs, and SQL Server.',
      tr: 'Kurye ve restoran operasyonları için canlı takip, REST API\'ler ve SQL Server içeren mobil ve web uygulamalarının frontend, backend ve yönetim panelleri üzerinde çalıştım.',
    },
    details: {
      en: [
        'CallerID: A Flutter app that matches incoming calls with saved contacts and passes the caller to HesapKurye or HesapPOS. The most challenging part was normalizing the phone number formats. A coworker reported using it to land higher-value contracts.',
        'HesapKurye Mobile: A Flutter admin app featuring live courier tracking, AES-256 encrypted credentials, and dynamic pricing within a multi-module codebase. I worked across the frontend, backend, and admin panels. It is now in closed beta and is set to replace the old web dashboard.',
        'HesapKurye API: An ASP.NET MVC backend with token middleware, GeoJSON polygons for delivery zones, and parameterized SQL. I also moved slow permission triggers out of SQL and into C# service classes. I learned firsthand how quickly an untested authentication layer can become a headache.',
        'HesapPOS-Trendyol Integration: Two-way menu synchronization via the Trendyol batch API with partial failure handling. I managed to get it working despite the outdated integration documentation. Bulk updates cut the manual work by nearly 90%.',
        'Receipt App (prototype): A Flutter OCR app that reads Turkish receipts with Google Cloud Vision and sends them to HesapKurye as structured JSON.',
      ],
      tr: [
        'CallerID: Gelen aramaları kayıtlı kişilerle eşleştirip arayanı HesapKurye\'ye ya da HesapPOS\'a ileten Flutter uygulaması; projenin beni zorlayan kısmı numaraların formatlarını normalize etmekti. Sonradan bir iş arkadaşım bu uygulamayı kullanarak daha yüksek bedelli sözleşmeler kapattığını söyledi.',
        'HesapKurye Mobile: Canlı kurye takibi, AES-256 ile saklanan kimlik bilgileri ve çok modüllü kod tabanında dinamik fiyatlar içeren Flutter yönetim uygulaması. Frontend, backend ve yönetim panelleri üzerinde çalıştım. Şu an kapalı betada ve eski web panelinin yerini alacak.',
        'HesapKurye API: Teslim bölgeleri için GeoJSON çokgenleri ve parametreli SQL ile token ara yazılımlı ASP.NET MVC. Yavaşlatan yetki trigger\'larını da SQL\'den çıkarıp C# servis sınıflarına taşıdım. Test yazmayı es geçtiğim bir kimlik doğrulama katmanının başıma ne kadar hızlı dert açtığını yaşayarak öğrendim.',
        'HesapPOS-Trendyol Entegrasyonu: Kısmi hata yönetimiyle Trendyol toplu API üzerinden çift yönlü menü senkronizasyonu; entegrasyon hakkındaki belgeler eski olsa da bir şekilde hallettim. Toplu güncellemeler manuel işi yaklaşık %90 azalttı.',
        'Fiş Uygulaması (prototip): Türkçe fişleri Google Cloud Vision ile okuyup HesapKurye\'ye yapılandırılmış JSON olarak gönderen Flutter OCR uygulaması.',
      ],
    },
  },
  {
    id: 'agu-research',
    kind: 'internship',
    company: { en: 'Abdullah Gül University', tr: 'Abdullah Gül Üniversitesi' },
    role: {
      en: 'AI Research Intern',
      tr: 'Yapay Zeka Araştırma Stajyeri',
    },
    start: '2025-06',
    end: '2025-08',
    summary: {
      en: 'Fine-tuned Qwen2.5 using LoRA to act as a customer support assistant and built a lightweight Gradio interface for testing.',
      tr: 'Qwen2.5\'i müşteri destek asistanı olarak davranacak şekilde LoRA ile fine-tune ettim ve test için küçük bir Gradio arayüzü kurdum.',
    },
    details: {
      en: [
        'I fine-tuned the Qwen2.5 model using LoRA to act as a customer support bot. I personally managed hardware and software challenges, such as configuring \'bitsandbytes\' on Windows, cleaning problematic datasets, and handling 4-bit model training under strict VRAM limits. I also integrated a Gradio interface into the pipeline to allow for manual testing of the model.',
      ],
      tr: [
        'Qwen2.5 modelini bir müşteri destek botu olarak çalışacak şekilde LoRA ile fine-tune ettim. Windows ortamında \'bitsandbytes\' yapılandırması, sorunlu veri setlerinin temizlenmesi ve kısıtlı VRAM altında 4-bit model eğitimi gibi donanım/yazılım zorluklarını bizzat yönettim. Modelin manuel olarak test edilebilmesi için de sürece bir Gradio arayüzü entegre ettim.',
      ],
    },
    note: {
      en: 'Asst. Prof. Mehmet Gökhan Bakal',
      tr: 'Dr. Öğr. Üyesi Mehmet Gökhan Bakal',
    },
    projectSlug: 'qwen-chatbot',
  },
  {
    id: 'afac-tech',
    kind: 'internship',
    company: { en: 'AF/AC Bilişim', tr: 'AF/AC Bilişim' },
    role: {
      en: 'Computer Vision Intern',
      tr: 'Bilgisayarlı Görü Stajyeri',
    },
    start: '2024-08',
    end: '2024-09',
    summary: {
      en: 'A YOLOv8-based fire and smoke detection system trained entirely on my home hardware.',
      tr: 'Evdeki donanımla eğittiğim YOLOv8 tabanlı yangın ve duman tespit sistemi.',
    },
    details: {
      en: [
        'I developed a fire and smoke detection system, starting with OpenCV for image processing basics, testing with YOLOv5, and ultimately optimizing with YOLOv8 after seeing the performance gap. I integrated an alert mechanism that automatically sends an email notification upon detection. I personally navigated the challenges of training a model on a GPU with tight VRAM constraints. Although I initially started building my own dataset, I realized it made much more sense to switch to Roboflow\'s open-source datasets to balance time and efficiency, so I did exactly that.',
      ],
      tr: [
        'Görüntü işleme temellerini OpenCV ile atıp, önce YOLOv5 ile test ettiğim, ardından performansı görünce YOLOv8 ile optimize ettiğim bir yangın ve duman tespit sistemi geliştirdim. Sisteme, tespit anında e-posta ile otomatik bildirim gönderen bir uyarı mekanizması ekledim. Kısıtlı VRAM kapasitesine sahip bir GPU üzerinde model eğitmenin zorluklarını bizzat yönettim. Başlangıçta kendi veri setimi oluştursam da, zaman ve verimlilik dengesini gözeterek Roboflow\'un açık kaynaklı veri setlerine geçiş yapmanın çok daha mantıklı olduğunu gördüm, ve öyle yaptım.',
      ],
    },
    projectSlug: 'fire-detection',
  },
  {
    id: 'outlier',
    kind: 'contract',
    company: { en: 'Outlier.AI', tr: 'Outlier.AI' },
    role: {
      en: 'Independent Contractor',
      tr: 'Bağımsız Yüklenici',
    },
    start: '2024-07',
    summary: {
      en: 'Evaluating and ranking AI-generated responses for correctness, consistency and quality, remotely and alongside my other work.',
      tr: 'Yapay zekanın ürettiği yanıtları doğruluk, tutarlılık ve kaliteye göre değerlendirip sıralıyorum; uzaktan ve diğer işlerimle paralel yürüyor.',
    },
    details: {
      en: [
        'I review prompt-response pairs across a wide range of topics and rank model completions against detailed quality guidelines, in a production-oriented workflow with strict annotation standards.',
      ],
      tr: [
        'Çok çeşitli konulardaki istem-yanıt (prompt-response) çiftlerini inceliyor, model çıktılarını ayrıntılı kalite yönergelerine göre sıralıyorum; katı etiketleme standartları olan, prodüksiyona yönelik bir iş akışı.',
      ],
    },
    note: { en: 'Remote', tr: 'Uzaktan' },
  },
];

export const sortedExperience = (): ExperienceEntry[] =>
  [...experience].sort((a, b) => b.start.localeCompare(a.start));
