export const OFFICIAL_LINKS_META = {
  eyebrow: 'Marvel Studios // Official Video Gallery',
  heading: 'OFFICIAL DOOMSDAY TRANSMISSIONS',
  subtitle:
    'Watch the official announcements, character reveals, teasers and trailers from Marvel Studios.',
};

function buildVideoEntry({ id, order, title, category, videoId, url }) {
  return {
    id,
    order,
    title,
    category,
    videoId,
    thumbnailUrl: `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`,
    url,
  };
}

export const OFFICIAL_VIDEOS = [
  buildVideoEntry({
    id: 'video-01',
    order: 1,
    title: 'Steve Rogers Will Return in Avengers: Doomsday',
    category: 'CHARACTER REVEAL',
    videoId: 'UiMg566PREA',
    url: 'https://www.youtube.com/watch?v=UiMg566PREA&list=PLK5HARgNfgj9X7HUcclw_zxvOxZXlfjYh&index=14',
  }),
  buildVideoEntry({
    id: 'video-02',
    order: 2,
    title: 'Thor Will Return in Avengers: Doomsday',
    category: 'CHARACTER REVEAL',
    videoId: '1clWprLC5Ak',
    url: 'https://www.youtube.com/watch?v=1clWprLC5Ak&list=PLK5HARgNfgj9X7HUcclw_zxvOxZXlfjYh&index=13',
  }),
  buildVideoEntry({
    id: 'video-03',
    order: 3,
    title: 'The X-Men Will Return in Avengers: Doomsday',
    category: 'CHARACTER REVEAL',
    videoId: 'kH1XlwHQv9o',
    url: 'https://www.youtube.com/watch?v=kH1XlwHQv9o&list=PLK5HARgNfgj9X7HUcclw_zxvOxZXlfjYh&index=12',
  }),
  buildVideoEntry({
    id: 'video-04',
    order: 4,
    title: 'The Wakandans and Fantastic Four Will Return in Avengers: Doomsday',
    category: 'CHARACTER REVEAL',
    videoId: '399Ez7WHK5s',
    url: 'https://www.youtube.com/watch?v=399Ez7WHK5s&list=PLK5HARgNfgj9X7HUcclw_zxvOxZXlfjYh&index=11',
  }),
  buildVideoEntry({
    id: 'video-05',
    order: 5,
    title: 'Avengers: Doomsday – Official Trailer',
    category: 'OFFICIAL TRAILER',
    videoId: 'irVNGjRFZGk',
    url: 'https://www.youtube.com/watch?v=irVNGjRFZGk&list=PLK5HARgNfgj9X7HUcclw_zxvOxZXlfjYh&index=9',
  }),
  buildVideoEntry({
    id: 'video-06',
    order: 6,
    title: 'Avengers: Doomsday – Special Look',
    category: 'SPECIAL LOOK',
    videoId: 'X1aFkAkFASk',
    url: 'https://www.youtube.com/watch?v=X1aFkAkFASk&list=PLK5HARgNfgj9X7HUcclw_zxvOxZXlfjYh&index=8',
  }),
  buildVideoEntry({
    id: 'video-07',
    order: 7,
    title: 'Avengers: Doomsday – Final Trailer',
    category: 'FINAL TRAILER',
    videoId: 'Wb8Tq_HD4E8',
    url: 'https://www.youtube.com/watch?v=Wb8Tq_HD4E8&list=PLK5HARgNfgj9X7HUcclw_zxvOxZXlfjYh&index=2',
  }),
];
