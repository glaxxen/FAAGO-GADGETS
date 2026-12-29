export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: readonly FaqItem[] = [
  {
    id: 'uk-used-quality',
    question: 'What does "UK Used · Grade A+" mean and how do you check Battery Health?',
    answer:
      'Grade A+ units are clean, factory-unlocked foreign-used phones with no cracked glass, working Face ID / biometrics, True Tone intact, and tested battery health. Before you pay, message us on WhatsApp and we will share an unedited 360° video plus a live Battery Health % screenshot of the exact phone.',
  },
  {
    id: 'swap-process',
    question: 'How does Phone Swap ("We Do Swap!") work?',
    answer:
      'Use our Swap Estimator to see an indicative trade-in range, then tap "Send Swap Request on WhatsApp". Share clear photos of your phone, storage size, Battery Health, and any faults. Final credit is confirmed after a quick physical and IMEI check — you simply pay the balance for your upgrade.',
  },
  {
    id: 'prices-indicative',
    question: 'Are the Naira prices shown on this page final?',
    answer:
      'Gadget prices in Nigeria fluctuate slightly with foreign exchange rates and daily stock arrival. Prices shown here are indicative retail estimates — tap any "Order on WhatsApp" button to confirm exact live pricing, colors in stock, and storage options before paying.',
  },
  {
    id: 'upgrade-lease',
    question: 'What is the "Apple Upgrade — Love it. Lease it. Upgrade it." section?',
    answer:
      'We help customers upgrade smoothly through direct phone swaps and flexible purchase arrangements where available. Message us on WhatsApp to ask what current upgrade or payment-spread options apply to the exact model you want.',
  },
  {
    id: 'genuine-check',
    question: 'How can I be sure every phone and accessory is 100% genuine?',
    answer:
      'We provide *#06# IMEI checks so you can verify model, warranty status, and network unlock status independently before completing your purchase. Chargers, cables, AirPods, and Watches are sourced sealed and tested cleanly.',
  },
  {
    id: 'brands-and-delivery',
    question: 'Do you sell Android brands too, and how do pickup or delivery work?',
    answer:
      'Yes! Alongside Apple iPhones, Watches, and AirPods, we stock Samsung, Xiaomi, Google Pixel, Huawei, Infinix, and Tecno plus genuine accessories. Reach us directly on +234 808 594 7887 on WhatsApp or phone to confirm pickup location and delivery timing.',
  },
] as const;
