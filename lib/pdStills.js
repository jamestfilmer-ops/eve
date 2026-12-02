// Public-domain film stills from Wikimedia Commons, each checked on 1 Dec 2026:
// the file exists and Commons lists it as "Public domain" (pre-1929 release in the US,
// or a film/trailer published without a valid copyright notice).
//
// Use <PdStill still={PD.key} caption="..." /> from app/components/CraftImage.
// Before adding a new one: confirm the license on the Commons file page, and use the
// real upload.wikimedia.org path the API returns. Guessed paths 404. (All twelve
// image links that were here before Dec 2026 were guessed and broken.)

const C = 'https://upload.wikimedia.org/wikipedia/commons/'

export const PD = {
  caligariStreet: {
    src: C + 'thumb/f/fd/CABINET_DES_DR_CALIGARI_01.jpg/960px-CABINET_DES_DR_CALIGARI_01.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:CABINET_DES_DR_CALIGARI_01.jpg',
    film: 'The Cabinet of Dr. Caligari', year: 1920, ratio: '1200/886',
  },
  caligariPoster: {
    src: C + '0/04/1920_Erich_Ludwig_Stahl_und_Otto_Arpke_Plakat-Variante_zum_Horrorfilm_%22Das_Cabinet_des_Dr._Caligari%22%2C_DECLA.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:1920_Erich_Ludwig_Stahl_und_Otto_Arpke_Plakat-Variante_zum_Horrorfilm_%22Das_Cabinet_des_Dr._Caligari%22,_DECLA.jpg',
    film: 'The Cabinet of Dr. Caligari (poster)', year: 1920, ratio: '509/700',
  },
  nosferatuLooming: {
    src: C + 'thumb/8/81/Film_Nosferatu_%28van_F%2C_SFA008003709.jpg/960px-Film_Nosferatu_%28van_F%2C_SFA008003709.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Film_Nosferatu_(van_F,_SFA008003709.jpg',
    film: 'Nosferatu', year: 1922, ratio: '2539/3587',
  },
  nosferatuStairs: {
    src: C + 'a/a8/Nosferatu_%281922%29_-_Count_Orlok_Climbing_Up_The_Stairs.gif',
    page: 'https://commons.wikimedia.org/wiki/File:Nosferatu_(1922)_-_Count_Orlok_Climbing_Up_The_Stairs.gif',
    film: 'Nosferatu', year: 1922, ratio: '584/438',
  },
  nosferatuDoorway: {
    src: C + '2/20/Nosferatu_%281922%29_-_Count_Orlok_Standing_In_A_Wooden_Doorway_%28Greyscale%29_%28cropped_01%29.png',
    page: 'https://commons.wikimedia.org/wiki/File:Nosferatu_(1922)_-_Count_Orlok_Standing_In_A_Wooden_Doorway_(Greyscale)_(cropped_01).png',
    film: 'Nosferatu', year: 1922, ratio: '625/938',
  },
  metropolisPoster: {
    src: C + 'thumb/2/25/Boris_Bilinski_%281900-1948%29_Plakat_f%C3%BCr_den_Film_Metropolis_%282%29.jpg/960px-Boris_Bilinski_%281900-1948%29_Plakat_f%C3%BCr_den_Film_Metropolis_%282%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Boris_Bilinski_(1900-1948)_Plakat_f%C3%BCr_den_Film_Metropolis_(2).jpg',
    film: 'Metropolis (poster by Boris Bilinski)', year: 1927, ratio: '1208/824',
  },
  metropolisStreet: {
    src: C + '9/9b/Set_photograph_from_%22Metropolis%22_%281927%29.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Set_photograph_from_%22Metropolis%22_(1927).jpg',
    film: 'Metropolis (set photograph)', year: 1927, ratio: '681/910',
  },
  kaneMicrophone: {
    src: C + 'thumb/f/fe/Citizen-Kane-Microphone.jpg/960px-Citizen-Kane-Microphone.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Citizen-Kane-Microphone.jpg',
    film: 'Citizen Kane (trailer)', year: 1941, ratio: '1280/960',
  },
  charadeTwoShot: {
    src: C + '3/3f/Audrey_Hepburn_and_Cary_Grant_1.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Audrey_Hepburn_and_Cary_Grant_1.jpg',
    film: 'Charade', year: 1963, ratio: '501/396',
  },
  charadeColonnade: {
    src: C + 'thumb/8/89/Charade_1963_Audrey_Hepburn.jpg/960px-Charade_1963_Audrey_Hepburn.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Charade_1963_Audrey_Hepburn.jpg',
    film: 'Charade', year: 1963, ratio: '1920/1080',
  },
  charadeHeadscarf: {
    src: C + 'thumb/9/92/Audrey_Hepburn_Charade_publicity_photo.jpg/960px-Audrey_Hepburn_Charade_publicity_photo.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:Audrey_Hepburn_Charade_publicity_photo.jpg',
    film: 'Charade (publicity photo)', year: 1963, ratio: '1600/1280',
  },
  charadeMarin: {
    src: C + 'thumb/7/7a/Charade_1963_Jacques_Marin.png/960px-Charade_1963_Jacques_Marin.png',
    page: 'https://commons.wikimedia.org/wiki/File:Charade_1963_Jacques_Marin.png',
    film: 'Charade', year: 1963, ratio: '1920/1039',
  },
  hisGirlFriday: {
    src: C + '0/0a/His_Girl_Friday_7.jpg',
    page: 'https://commons.wikimedia.org/wiki/File:His_Girl_Friday_7.jpg',
    film: 'His Girl Friday', year: 1940, ratio: '800/540',
  },
}
