export interface PhotoItem {
  id: string;
  src: string;
  caption: string;
  width: number;
  height: number;
  featured?: boolean;
}

export const LIFE_PHOTOS: PhotoItem[] = [
  { id: "01", src: "assets/life/life-01.jpg", caption: "躺在木地板上休息", width: 933, height: 1400 },
  { id: "02", src: "assets/life/life-02.jpg", caption: "秋日金黄的树叶", width: 1400, height: 788, featured: true },
  { id: "03", src: "assets/life/life-03.jpg", caption: "银杏树下的古建长廊", width: 1400, height: 596 },
  { id: "04", src: "assets/life/life-04.jpg", caption: "俯瞰海岸线", width: 1400, height: 933 },
  { id: "05", src: "assets/life/life-05.jpg", caption: "黑白色调的海边", width: 933, height: 1400 },
  { id: "06", src: "assets/life/life-06.jpg", caption: "日落下的剪影", width: 1400, height: 933, featured: true },
  { id: "07", src: "assets/life/life-07.jpg", caption: "街头的气球摊", width: 933, height: 1400, featured: true },
  { id: "08", src: "assets/life/life-08.jpg", caption: "路边遇见的猫", width: 1400, height: 933 },
  { id: "09", src: "assets/life/life-09.jpg", caption: "街边画像师", width: 1050, height: 1400 },
  { id: "10", src: "assets/life/life-10.jpg", caption: "行驶中的列车窗外", width: 1400, height: 788 },
  { id: "11", src: "assets/life/life-11.jpg", caption: "夜晚街头拍摄", width: 933, height: 1400 },
  { id: "12", src: "assets/life/life-12.jpg", caption: "雪场滑雪", width: 1400, height: 933 },
];

export const PORTRAIT_SHOTS = [
  { src: "assets/life/life-p1.jpg", alt: "手持相机走在林荫小径" },
  { src: "assets/life/life-p2.jpg", alt: "海边礁石留影" },
  { src: "assets/life/life-p3.jpg", alt: "雪场手持相机" },
  { src: "assets/life/life-p4.jpg", alt: "背着相机包逛市集" },
];

export interface MediaItem {
  title: string;
  sub: string;
  category: "film" | "series" | "book";
  poster: string;
}

export const MEDIA_SHELF: MediaItem[] = [
  { title: "《奥本海默》", sub: "电影 · 传记", category: "film", poster: "assets/media/oppenheimer.jpg" },
  { title: "《流浪地球》", sub: "电影 · 科幻", category: "film", poster: "assets/media/wandering-earth.jpg" },
  { title: "《F1：狂飙飞车》", sub: "电影 · 运动", category: "film", poster: "assets/media/f1.jpg" },
  { title: "《欢迎来龙餐馆》", sub: "电影 · 战争", category: "film", poster: "assets/media/dragon-restaurant.jpg" },
  { title: "《葬送的芙莉莲》", sub: "番剧 · 奇幻", category: "series", poster: "assets/media/frieren.jpg" },
  { title: "《进击的巨人》", sub: "番剧 · 热血", category: "series", poster: "assets/media/attack-on-titan.jpg" },
  { title: "《刺客伍六七》", sub: "番剧 · 搞笑 / 热血", category: "series", poster: "assets/media/scissor-seven.jpg" },
  { title: "《三体》", sub: "刘慈欣", category: "book", poster: "assets/media/three-body.jpg" },
  { title: "《白夜行》", sub: "东野圭吾", category: "book", poster: "assets/media/baiyexing.jpg" },
  { title: "《林海雪原》", sub: "曲波", category: "book", poster: "assets/media/linhai-xueyuan.jpg" },
];

export const PLAYLIST = [
  { title: "爱错", artist: "王力宏", cover: "assets/media/aicuo.jpg" },
  { title: "Baby", artist: "Justin Bieber", cover: "assets/media/baby.jpg" },
  { title: "We Don't Talk Anymore", artist: "Charlie Puth", cover: "assets/media/wedonttalkanymore.jpg" },
];
