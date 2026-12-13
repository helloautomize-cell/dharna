export type GuideVideo = {
  serviceSlug: string;
  youtubeId: string;
  youtubeTitle: string;
  displayTitle: string;
  summary: string;
  points: string[];
  uploadDate: string;
  duration: string;
  durationSeconds: number;
  durationLabel: string;
};

export const guideVideos: GuideVideo[] = [
  {
    serviceSlug: "/services/endometriosis-treatment-delhi/",
    youtubeId: "Z4j6tNhm34A",
    youtubeTitle: "Severe Period Pain? 5 Signs of Endometriosis #Shorts",
    displayTitle: "Five signs of endometriosis",
    summary: "This short visual checklist explains that severe period pain is not something to ignore. It lists pain that stops daily activities, pain during sex, pain when passing stool or urine, pelvic pain between periods and difficulty getting pregnant as reasons to speak with a gynaecologist.",
    points: [
      "Period pain that stops normal daily activities needs medical attention.",
      "Pain during sex, or pain when passing stool or urine, can be a warning sign.",
      "Pelvic pain between periods and difficulty getting pregnant should also be discussed.",
    ],
    uploadDate: "2026-12-10",
    duration: "PT10S",
    durationSeconds: 10,
    durationLabel: "10 seconds",
  },
  {
    serviceSlug: "/services/postnatal-care/",
    youtubeId: "45g8CTf0ZEc",
    youtubeTitle: "Postpartum Depression: You Are Not Alone",
    displayTitle: "Postpartum depression: you are not alone",
    summary: "This short video explains that persistent sadness, anxiety or overwhelm after childbirth can be part of postpartum depression. It encourages mothers to speak with a professional and accept support from people they trust.",
    points: [
      "Baby blues usually settle within the first two weeks.",
      "Persistent low mood, hopelessness, anxiety or difficulty bonding need assessment.",
      "Thoughts of self-harm or harming the baby need urgent medical help.",
    ],
    uploadDate: "2026-02-26",
    duration: "PT23S",
    durationSeconds: 23,
    durationLabel: "23 seconds",
  },
  {
    serviceSlug: "/services/family-planning-services/",
    youtubeId: "9uw4SqndUQY",
    youtubeTitle: "Valentine’s Day Health Message | Choose the Right Birth Control",
    displayTitle: "Choosing birth control",
    summary: "This short video introduces the idea that contraception should match your health, routine and pregnancy plans. It mentions pills, IUDs and condoms, and explains why a consultation helps compare benefits, limitations and correct use.",
    points: [
      "No single contraceptive method suits everyone.",
      "Your health history, side effects, routine and future pregnancy plans matter.",
      "Correct use affects how reliable a method is in everyday life.",
    ],
    uploadDate: "2026-02-14",
    duration: "PT19S",
    durationSeconds: 19,
    durationLabel: "19 seconds",
  },
  {
    serviceSlug: "/services/high-risk-pregnancy-specialist-in-dwarka/",
    youtubeId: "EvlS9ZeY-yU",
    youtubeTitle: "HighRisk Reel",
    displayTitle: "What high-risk pregnancy means",
    summary: "This short video explains that a high-risk pregnancy means closer monitoring. It lists health conditions present before pregnancy, problems that can develop during pregnancy, and the extra check-ups, scans and delivery planning that may follow.",
    points: [
      "Some risks are present before pregnancy, such as high blood pressure, diabetes, thyroid disease or problems in an earlier pregnancy.",
      "Other risks can develop during pregnancy, such as pre-eclampsia, gestational diabetes, significant anaemia, twins or growth concerns.",
      "Care may involve more frequent check-ups, extra tests and scans, delivery planning and sometimes a wider hospital team.",
    ],
    uploadDate: "2026-12-03",
    duration: "PT28S",
    durationSeconds: 28,
    durationLabel: "28 seconds",
  },
];

export function videoForGuide(serviceSlug: string): GuideVideo | undefined {
  return guideVideos.find((video) => video.serviceSlug === serviceSlug);
}

export function videoWatchUrl(video: GuideVideo): string {
  return `https://www.youtube.com/watch?v=${video.youtubeId}`;
}

export function videoEmbedUrl(video: GuideVideo): string {
  return `https://www.youtube-nocookie.com/embed/${video.youtubeId}`;
}

export function videoThumbnailUrl(video: GuideVideo): string {
  return `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`;
}
