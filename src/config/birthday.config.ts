export interface MemoryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface WishItem {
  id: number;
  title: string;
  message: string;
}

export interface BengaliBirthdayConfig {
  herName: string;
  senderName: string;
  birthdayDate: string;
  theme: {
    colors: {
      butter: string;
      sunshine: string;
      ivory: string;
      white: string;
      gold: string;
      cream: string;
      ink: string;
      inkSoft: string;
    };
  };
  editorialAssets: {
    openingBouquet: string;
    heroRoses: string;
    botanicalBouquet: string;
    cakeLit: string;
    cakeBlown: string;
    giftClosed: string;
    giftBouquet: string;
    envelopeRose: string;
  };
  music: {
    /** আপনার পছন্দের বাংলা ইনস্ট্রুমেন্টাল MP3 ফাইল public/music/birthday-song.mp3 হিসেবে রাখুন */
    audioSrc: string;
    trackTitle: string;
    playingLabel: string;
    pausedLabel: string;
    useBuiltInMelodyFallback: boolean;
  };
  navigation: {
    sceneTitles: string[];
    backLabel: string;
    chapterPrefix: string;
  };
  scenes: {
    hero: {
      dateBadge: string;
      headline: string;
      subQuestion: string;
      ctaLabel: string;
      musicHint: string;
    };
    welcome: {
      eyebrow: string;
      greeting: string;
      subtitle: string;
      nextLabel: string;
    };
    appreciation: {
      eyebrow: string;
      heading: string;
      lines: string[];
      nextLabel: string;
    };
    wishes: {
      eyebrow: string;
      heading: string;
      subheading: string;
      revealAllLabel: string;
      allRevealedNote: string;
      items: WishItem[];
      nextLabel: string;
    };
    memories: {
      eyebrow: string;
      heading: string;
      subheading: string;
      tapToZoomHint: string;
      closeLabel: string;
      prevLabel: string;
      nextPhotoLabel: string;
      photos: MemoryPhoto[];
      nextLabel: string;
    };
    cake: {
      eyebrow: string;
      heading: string;
      instruction: string;
      blowButtonLabel: string;
      relightLabel: string;
      wishGrantedText: string;
      wishGrantedSubtext: string;
      nextLabel: string;
    };
    gift: {
      eyebrow: string;
      heading: string;
      closedPrompt: string;
      openButtonLabel: string;
      revealTitle: string;
      revealMessage: string;
      nextLabel: string;
    };
    letter: {
      eyebrow: string;
      heading: string;
      envelopeTo: string;
      sealPrompt: string;
      readAllLabel: string;
      salutation: string;
      paragraphs: string[];
      closing: string;
      signature: string;
      nextLabel: string;
    };
    final: {
      eyebrow: string;
      featuredPhotoSrc: string;
      featuredPhotoAlt: string;
      featuredPhotoCaption: string;
      lineOne: string;
      lineTwo: string;
      closingGreeting: string;
      celebrateAgainLabel: string;
      replayLabel: string;
    };
  };
}

/**
 * কেন্দ্রীয় কনফিগারেশন ফাইল
 * নাম, তারিখ, ছবি, ক্যাপশন, চিঠি, রঙ ও সুর এখান থেকেই সহজে পরিবর্তন করা যাবে।
 */
export const birthdayConfig: BengaliBirthdayConfig = {
  herName: "সৃজা",
  senderName: "[তোমার নাম]",
  birthdayDate: "১৩ই ডিসেম্বর",

  theme: {
    colors: {
      butter: "#FFF0B8",
      sunshine: "#F8DF83",
      ivory: "#FFFDF6",
      white: "#FFFFFF",
      gold: "#E8C66A",
      cream: "#F7F0DD",
      ink: "#332712",
      inkSoft: "#6C5933",
    },
  },

  editorialAssets: {
    openingBouquet: "/editorial/opening-bouquet.jpg",
    heroRoses: "/editorial/hero-roses.jpg",
    botanicalBouquet: "/editorial/botanical-roses.jpg",
    cakeLit: "/editorial/cake-lit.jpg",
    cakeBlown: "/editorial/cake-blown.jpg",
    giftClosed: "/editorial/gift-closed.jpg",
    giftBouquet: "/editorial/gift-bouquet.jpg",
    envelopeRose: "/editorial/envelope-rose.jpg",
  },

  music: {
    audioSrc: "/music/birthday-song.mp3",
    trackTitle: "মিষ্টি সুর",
    playingLabel: "সুর বাজছে",
    pausedLabel: "বিরতি",
    useBuiltInMelodyFallback: true,
  },

  navigation: {
    sceneTitles: [
      "চমক",
      "শুভেচ্ছা",
      "তোমার কথা",
      "পাঁচটি কামনা",
      "ছবির পাতা",
      "কেক ও ইচ্ছে",
      "ছোট্ট উপহার",
      "একটি চিঠি",
      "শেষ শুভেচ্ছা",
    ],
    backLabel: "আগের পাতায় ফেরো",
    chapterPrefix: "পাতা",
  },

  scenes: {
    hero: {
      dateBadge: "১৩ই ডিসেম্বর • বিশেষ দিন",
      headline: "এই যে! তোমার জন্য একটা ছোট্ট সারপ্রাইজ আছে! 🥹💛",
      subQuestion: "একটু খুলে দেখবে? 🌼",
      ctaLabel: "চলো, শুরু করি! 💛",
      musicHint: "শুরু করলে মৃদু বাংলা সুর বেজে উঠবে",
    },
    welcome: {
      eyebrow: "ভালোবাসা ও রোদ্দুর",
      greeting: "শুভ জন্মদিন, প্রিয় মানুষ! 💛",
      subtitle: "তোমার বিশেষ দিনটা আরও একটু সুন্দর করে তুলতেই এই ছোট্ট আয়োজন।",
      nextLabel: "এগিয়ে যাই 🌼",
    },
    appreciation: {
      eyebrow: "কিছু মিষ্টি কথা",
      heading: "জানো, তুমি কতটা স্পেশাল?",
      lines: [
        "তোমার হাসিটা যেন একরাশ রোদ্দুর।",
        "তোমার সরলতা আর সুন্দর মনটা সত্যিই ভীষণ ভালো লাগে।",
        "তোমার সঙ্গে কাটানো ছোট ছোট মুহূর্তগুলোও সুন্দর।",
        "তুমি যেমন, ঠিক তেমনই থেকো সবসময়।",
      ],
      nextLabel: "আরও একটু এগোই 🌼",
    },
    wishes: {
      eyebrow: "পাঁচটি সুন্দর প্রার্থনা",
      heading: "তোমার জন্য ছোট্ট কিছু কামনা",
      subheading: "প্রতিটা মাখন-হলুদ কার্ডে আলতো ট্যাপ করে শুভেচ্ছাগুলো দেখে নাও।",
      revealAllLabel: "সবগুলো একসাথে খুলি",
      allRevealedNote: "তোমার প্রতিটা দিন এমনই সোনালি রোদ্দুরে ভরে থাকুক।",
      items: [
        {
          id: 1,
          title: "প্রথম কামনা",
          message: "তোমার জীবন ভরে উঠুক অফুরন্ত আনন্দে।",
        },
        {
          id: 2,
          title: "দ্বিতীয় কামনা",
          message: "তোমার প্রতিটা স্বপ্ন একদিন সত্যি হোক।",
        },
        {
          id: 3,
          title: "তৃতীয় কামনা",
          message: "তোমার মুখের হাসিটা কখনও মলিন না হোক।",
        },
        {
          id: 4,
          title: "চতুর্থ কামনা",
          message: "জীবনের প্রতিটা পথে আসুক সুন্দর সুন্দর মুহূর্ত।",
        },
        {
          id: 5,
          title: "পঞ্চম কামনা",
          message: "তুমি সবসময় ভালো থেকো, সুস্থ থেকো আর হাসিখুশি থেকো।",
        },
      ],
      nextLabel: "ছবির পাতায় যাই 🌼",
    },
    memories: {
      eyebrow: "সুন্দর কিছু ফ্রেম",
      heading: "ফ্রেমে বাঁধা হাসি",
      subheading: "বড় করে দেখতে যেকোনো ছবিতে ট্যাপ করো।",
      tapToZoomHint: "বড় করে দেখো",
      closeLabel: "বন্ধ করো",
      prevLabel: "আগের ছবি",
      nextPhotoLabel: "পরের ছবি",
      photos: [
        {
          id: "p-01",
          src: "/photos/festive-07-yellow-saree-selfie.jpg",
          alt: "হলুদ শাড়ি ও ফুলে সৃজার হাসিমুখ",
          caption: "সকালের রোদ্দুরের মতো মিষ্টি একটি হাসি",
        },
        {
          id: "p-02",
          src: "/photos/festive-06-yellow-saree-car.jpg",
          alt: "হলুদ শাড়িতে সৃজার ছবি",
          caption: "সোনালি আলোয় সুন্দর একটি মুহূর্ত",
        },
        {
          id: "p-03",
          src: "/photos/festive-08-pink-banarasi.jpg",
          alt: "সাজগোজ করা অবস্থায় সৃজার হাসিমুখ",
          caption: "ভীষণ স্নিগ্ধ ও সুন্দর একটি ফ্রেম",
        },
        {
          id: "p-04",
          src: "/photos/growing-04-bougainvillea.jpg",
          alt: "ফুল হাতে নিয়ে সৃজার হাসিমুখ",
          caption: "ফুলের মতোই শান্ত ও কোমল একটি মুহূর্ত",
        },
        {
          id: "p-05",
          src: "/photos/festive-05-green-saree-flower.jpg",
          alt: "কানে সাদা ফুল ও শাড়িতে সৃজা",
          caption: "সাদা ফুলের সঙ্গে মানিয়ে যাওয়া মিষ্টি হাসি",
        },
        {
          id: "p-06",
          src: "/photos/growing-01-guitar-saree.jpg",
          alt: "গিটার হাতে সৃজার ছবি",
          caption: "সুর আর বিকেলের নরম আলো",
        },
        {
          id: "p-07",
          src: "/photos/festive-02-red-fairy-lights.jpg",
          alt: "আলোর মাঝে দাঁড়িয়ে সৃজার হাসিমুখ",
          caption: "আলোর নিচে সবচেয়ে উজ্জ্বল হাসি",
        },
        {
          id: "p-08",
          src: "/photos/festive-03-temple-steps.jpg",
          alt: "সিঁড়িতে বসে হাসিমুখে সৃজার ছবি",
          caption: "হঠাৎ ধরা পড়া নির্মল আনন্দের মুহূর্ত",
        },
        {
          id: "p-09",
          src: "/photos/festive-04-teal-saree.jpg",
          alt: "খোলা মাঠে শাড়িতে সৃজার ছবি",
          caption: "সহজ, সুন্দর ও প্রাণবন্ত একটি ছবি",
        },
        {
          id: "p-10",
          src: "/photos/festive-01-purple-smile.jpg",
          alt: "সবুজ প্রকৃতির মাঝে সৃজার হাসিমুখ",
          caption: "প্রকৃতির মাঝে মিষ্টি একটি হাসি",
        },
        {
          id: "p-11",
          src: "/photos/growing-03-night-lights.jpg",
          alt: "সন্ধ্যার আলোর নিচে সৃজার ছবি",
          caption: "সন্ধ্যার আলোয় সুন্দর একটি মুহূর্ত",
        },
        {
          id: "p-12",
          src: "/photos/growing-02-goofy-turban.jpg",
          alt: "মজার সাজে সৃজার হাসিখুশি ছবি",
          caption: "আনন্দ আর মজার ছোট্ট একটি ফ্রেম",
        },
        {
          id: "p-13",
          src: "/photos/childhood-01-baby-smile.jpg",
          alt: "ছোট্ট সৃজার খিলখিল হাসির ছবি",
          caption: "নিষ্পাপ ও সুন্দর একটি হাসি",
        },
        {
          id: "p-14",
          src: "/photos/childhood-02-brother-hug.jpg",
          alt: "ছোট্ট সৃজার কোলের একটি আদুরে ছবি",
          caption: "স্নেহ ও ভালোবাসায় ভরা একটি ফ্রেম",
        },
        {
          id: "p-15",
          src: "/photos/childhood-03-mom-yellow.jpg",
          alt: "ছোটবেলার হলুদ জামা পরা মিষ্টি ছবি",
          caption: "হলুদ জামায় ছোট্ট এক টুকরো রোদ্দুর",
        },
        {
          id: "p-16",
          src: "/photos/childhood-04-mom-saree.jpg",
          alt: "ছোটবেলার সাজগোজের একটি ছবি",
          caption: "যত্ন করে তুলে রাখা মিষ্টি একটি ছবি",
        },
        {
          id: "p-17",
          src: "/photos/childhood-05-beach-stand.jpg",
          alt: "খোলা আকাশের নিচে সমুদ্রের ধারে তোলা ছবি",
          caption: "খোলা আকাশের নিচে শান্ত একটি মুহূর্ত",
        },
        {
          id: "p-18",
          src: "/photos/childhood-06-beach-waves.jpg",
          alt: "সমুদ্রের ঢেউয়ের মাঝে তোলা ছবি",
          caption: "ঢেউ আর আনন্দে ভরা সুন্দর একটি দিন",
        },
        {
          id: "p-19",
          src: "/photos/childhood-07-nalanda-pose.jpg",
          alt: "ছোটবেলার মিষ্টি ভঙ্গিমায় তোলা একটি ছবি",
          caption: "ছবিতে ধরা পড়া সুন্দর একটি মুহূর্ত",
        },
      ],
      nextLabel: "কেকের কাছে যাই 🌼",
    },
    cake: {
      eyebrow: "জন্মদিনের কেক",
      heading: "এবার একটা ইচ্ছে চেয়ে নাও...",
      instruction: "মনে মনে সুন্দর ইচ্ছেটা ভেবে নাও, তারপর মোমবাতিগুলো নিভিয়ে দাও।",
      blowButtonLabel: "মোমবাতিগুলো নিভিয়ে দিই",
      relightLabel: "আবার জ্বালাই",
      wishGrantedText: "তোমার সব ইচ্ছে পূরণ হোক! 💛",
      wishGrantedSubtext: "নতুন বছরটা তোমার জীবনে বয়ে আনুক শান্তি, হাসি আর সুন্দর সব দিন।",
      nextLabel: "উপহারটা দেখে নিই 🌼",
    },
    gift: {
      eyebrow: "হলুদ রিবনে বাঁধা উপহার",
      heading: "তোমার জন্য একটা ছোট্ট উপহার আছে!",
      closedPrompt: "আইভরি উপহারের বাক্সটা খুলে দেখতে নিচের বোতামে ট্যাপ করো।",
      openButtonLabel: "উপহারটা খুলে দেখি",
      revealTitle: "একগুচ্ছ তাজা হলুদ গোলাপ",
      revealMessage: "এই ফুলগুলোর মতোই তোমার জীবন সুন্দর আর সুবাসে ভরে উঠুক।",
      nextLabel: "তোমার চিঠিটা পড়ো 🌼",
    },
    letter: {
      eyebrow: "ক্রিম কাগজে লেখা চিঠি",
      heading: "তোমার জন্য ছোট্ট একটি চিঠি",
      envelopeTo: "প্রিয় সৃজার জন্য 💛",
      sealPrompt: "খামটি খুলতে সোনালি সিলমোহরে ট্যাপ করো",
      readAllLabel: "পুরো চিঠি একবারে দেখি",
      salutation: "প্রিয় সৃজা,",
      paragraphs: [
        "আজকের দিনটা তোমার জন্য অনেক অনেক আনন্দ নিয়ে আসুক।",
        "তোমার জীবনে যেন সবসময় সুন্দর মুহূর্ত, ভালোবাসা আর সাফল্য এসে ভিড় করে। তোমার প্রতিটা ছোট-বড় স্বপ্ন পূরণ হোক। মন খারাপের দিনগুলো খুব তাড়াতাড়ি কেটে যাক, আর হাসির মুহূর্তগুলো দীর্ঘস্থায়ী হোক।",
        "সবসময় নিজের মতো সুন্দর থেকো। তোমার মুখের এই মিষ্টি হাসিটা যেন কখনও হারিয়ে না যায়।",
        "অনেক অনেক ভালোবাসা আর শুভকামনা রইল তোমার জন্য।",
      ],
      closing: "ভালোবাসা ও শুভকামনাসহ,",
      signature: "শুভ জন্মদিন! 💛",
      nextLabel: "শেষ চমক দেখো 🌼",
    },
    final: {
      eyebrow: "১৩ই ডিসেম্বর • শুভ জন্মদিন",
      featuredPhotoSrc: "/photos/festive-07-yellow-saree-selfie.jpg",
      featuredPhotoAlt: "হলুদ শাড়ি ও হলুদ ফুলে সৃজার হাসিমুখের ছবি",
      featuredPhotoCaption: "সৃজা • ১৩ই ডিসেম্বর",
      lineOne: "পৃথিবীর সব সুন্দর মুহূর্ত তোমার জীবনে এসে ধরা দিক।",
      lineTwo: "অনেক ভালো থেকো, অনেক হাসো। তোমার জন্য রইল একরাশ ভালোবাসা আর অফুরন্ত শুভকামনা।",
      closingGreeting: "শুভ জন্মদিন! 🌼💛",
      celebrateAgainLabel: "আবার সোনালি শুভেচ্ছা জানাই",
      replayLabel: "শুরু থেকে আবার দেখি",
    },
  },
};
