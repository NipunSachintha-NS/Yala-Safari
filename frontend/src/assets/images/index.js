// Site photography: Sri Lankan wildlife and safari jeeps, sourced from Wikimedia Commons.
// Every photo is CC BY / CC BY-SA licensed, so each entry carries its attribution,
// which is rendered on the /photo-credits page. Keep `credit` with any photo you add.

import heroLeopardSrc from './hero-leopard.webp';
import leopardMorningSrc from './leopard-morning.webp';
import leopardPortraitSrc from './leopard-portrait.webp';
import leopardAvatarSrc from './leopard-avatar.webp';
import leopardYalaSrc from './leopard-yala.webp';
import elephantHerdSrc from './elephant-herd.webp';
import deerWalkingSrc from './deer-walking.webp';
import elephantTrackSrc from './elephant-track.webp';
import elephantRockSrc from './elephant-rock.webp';
import slothBearSrc from './sloth-bear.webp';
import peacockSrc from './peacock.webp';
import crocodileSrc from './crocodile.webp';
import spottedDeerSrc from './spotted-deer.webp';
import jeepOpenRoofSrc from './jeep-open-roof.webp';
import jeepHardtopSrc from './jeep-hardtop.webp';
import jeepConvoySrc from './jeep-convoy.webp';
import jeepTrackViewSrc from './jeep-track-view.webp';
import yalaDuskSrc from './yala-dusk.webp';
import yalaLagoonSunsetSrc from './yala-lagoon-sunset.webp';
import trackerKasunSrc from './tracker-kasun.webp';
import trackerNuwanSrc from './tracker-nuwan.webp';
import trackerDilanthaSrc from './tracker-dilantha.webp';

const BY_SA_3 = { license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0' };
const BY_SA_4 = { license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0' };
const BY_2 = { license: 'CC BY 2.0', licenseUrl: 'https://creativecommons.org/licenses/by/2.0' };
const commons = (file) => `https://commons.wikimedia.org/wiki/File:${file}`;

// ---- Wildlife ----

export const heroLeopard = {
  src: heroLeopardSrc,
  alt: 'Sri Lankan leopard beneath a large tree in Yala National Park',
  credit: { title: 'Sri Lankan leopard (Panthera pardus kotiya)', author: 'Senthi Aathavan Senthilverl', ...BY_SA_4, source: commons('Sri_Lankan_leopard_(Panthera_pardus_kotiya).jpg') },
};

export const leopardMorning = {
  src: leopardMorningSrc,
  alt: 'Sri Lankan leopard walking through dry grassland in Yala',
  credit: { title: 'Sri Lankan leopard (Panthera pardus kotiya) 01', author: 'Senthi Aathavan Senthilverl', ...BY_SA_4, source: commons('Sri_Lankan_leopard_(Panthera_pardus_kotiya)_01.jpg') },
};

export const leopardPortrait = {
  src: leopardPortraitSrc,
  alt: 'Close-up of a Sri Lankan leopard in Yala',
  credit: { title: 'Death Stare', author: 'Chamara Lokuliyana', ...BY_SA_4, source: commons('Death_Stare.jpg') },
};

// Square crop of leopardPortrait, used as the ERP sidebar logo.
export const leopardAvatar = {
  src: leopardAvatarSrc,
  alt: 'Sri Lankan leopard',
  credit: { ...leopardPortrait.credit, note: 'cropped' },
};

export const leopardYala = {
  src: leopardYalaSrc,
  alt: 'Sri Lankan leopard sitting in the undergrowth at Yala National Park',
  credit: { title: 'Srilankan leopard (panthera pardus kotiya) shot in Yala National Park', author: 'AdrianRanasinghe', ...BY_SA_4, source: commons('Srilankan_leopard_(panthera_pardus_kotiya)_shot_in_Yala_National_Park.jpg') },
};

export const elephantHerd = {
  src: elephantHerdSrc,
  alt: 'Sri Lankan elephant mother and calf drinking at a waterhole in Yala',
  credit: { title: 'Sri Lankan elephant (Elephas maximus maximus) females and calf', author: 'Charles J. Sharp', ...BY_SA_4, source: commons('Sri_Lankan_elephant_(Elephas_maximus_maximus)_females_and_calf.jpg') },
};

export const elephantTrack = {
  src: elephantTrackSrc,
  alt: 'Sri Lankan elephant and calf walking along a forest jeep track in Yala',
  credit: { title: 'Sri Lankan elephant (Elephas maximus maximus) female and calf 4 yrs', author: 'Charles J. Sharp', ...BY_SA_4, source: commons('Sri_Lankan_elephant_(Elephas_maximus_maximus)_female_and_calf_4_yrs.jpg') },
};

export const elephantRock = {
  src: elephantRockSrc,
  alt: 'Yala wetland with an elephant grazing below Elephant Rock',
  credit: { title: 'LK-yala-elefantenfels', author: 'Balou46', ...BY_SA_3, source: commons('LK-yala-elefantenfels.jpg') },
};

export const slothBear = {
  src: slothBearSrc,
  alt: 'Sri Lankan sloth bear walking across dry ground in Yala',
  credit: { title: 'Sri Lankan sloth bear (Melursus ursinus inornatus) male 6', author: 'Charles J. Sharp', ...BY_SA_4, source: commons('Sri_Lankan_sloth_bear_(Melursus_ursinus_inornatus)_male_6.jpg') },
};

export const peacock = {
  src: peacockSrc,
  alt: 'Indian peacock displaying its tail feathers at Yala',
  credit: { title: 'Peacock at Yala', author: 'Kasun Illangasinghe', ...BY_SA_4, source: commons('Peacock_at_Yala.jpg') },
};

export const crocodile = {
  src: crocodileSrc,
  alt: 'Mugger crocodile walking on a sandbank beside the water',
  credit: { title: 'Mugger crocodile (Crocodylus palustris) walking', author: 'Charles J. Sharp', ...BY_SA_4, source: commons('Mugger_crocodile_(Crocodylus_palustris)_walking.jpg') },
};

// `position` keeps both deer (antlers to hooves) in frame when a wide card crops the photo.
export const deerWalking = {
  src: deerWalkingSrc,
  alt: 'Pair of Sri Lankan spotted deer walking through grassland in Yala',
  position: 'center 65%',
  credit: { title: 'Sri Lankan spotted deer (Axis axis ceylonensis) female and male', author: 'Charles J. Sharp', ...BY_SA_4, source: commons('Sri_Lankan_spotted_deer_(Axis_axis_ceylonensis)_female_and_male.jpg') },
};

export const spottedDeer = {
  src: spottedDeerSrc,
  alt: 'Two Sri Lankan spotted deer in a forest clearing at Yala',
  credit: { title: 'Srilnakan Deers at Yala national park', author: 'Abishek Palraj', ...BY_SA_4, source: commons('Srilnakan_Deers_at_Yala_national_park.jpg') },
};

// ---- Safari jeeps ----

export const jeepOpenRoof = {
  src: jeepOpenRoofSrc,
  alt: 'Open-roof safari jeep with a herd of elephants behind it',
  credit: { title: 'Jeep Safari 01 (7568346170)', author: 'shankar s. from Dubai, united arab emirates', ...BY_2, source: commons('Jeep_Safari_01_(7568346170).jpg') },
};

export const jeepHardtop = {
  src: jeepHardtopSrc,
  alt: 'Hardtop safari jeeps parked in Yala National Park',
  credit: { title: 'LK-yala-jeeps', author: 'Balou46', ...BY_SA_3, source: commons('LK-yala-jeeps.jpg') },
};

export const jeepConvoy = {
  src: jeepConvoySrc,
  alt: 'Safari jeeps with guests driving along a red dirt track in Yala',
  credit: { title: 'Safari - Yala NP', author: 'Dan arndt', ...BY_SA_4, source: commons('Safari_-_Yala_NP.jpg') },
};

export const jeepTrackView = {
  src: jeepTrackViewSrc,
  alt: 'View from a safari jeep down a dirt track in Yala',
  credit: { title: 'Inside Yala', author: 'MrLDGCA', ...BY_SA_4, source: commons('Inside_Yala.jpg') },
};

// ---- Landscapes ----

export const yalaDusk = {
  src: yalaDuskSrc,
  alt: 'Sunset behind silhouetted trees in Yala National Park',
  credit: { title: 'Dusk at Yala', author: 'Krozairo1994', ...BY_SA_4, source: commons('Dusk_at_Yala.jpg') },
};

export const yalaLagoonSunset = {
  src: yalaLagoonSunsetSrc,
  alt: 'Sunset over a lagoon in Yala National Park',
  credit: { title: 'Yala National Park bordering the Indian Ocean', author: 'Annelicious i', ...BY_SA_4, source: commons('Yala_National_Park_bordering_the_Indian_Ocean.jpg') },
};

// ---- Team portraits (placeholders) ----
// Unsplash stock photos of Sri Lankan men, cropped to head-and-shoulders. They are not
// the people named on the About page: replace them with real staff photos before launch.
const UNSPLASH = { license: 'Unsplash License', licenseUrl: 'https://unsplash.com/license', note: 'cropped' };

export const trackerKasun = {
  src: trackerKasunSrc,
  credit: { title: 'A man in a blue polo shirt above a field, Kotmale, Sri Lanka', author: 'Aravinda Jayathilaka', ...UNSPLASH, source: 'https://unsplash.com/photos/geP2BjkIuHs' },
};

export const trackerNuwan = {
  src: trackerNuwanSrc,
  credit: { title: 'A smiling man in a striped polo shirt', author: 'Hanna Lazar', ...UNSPLASH, source: 'https://unsplash.com/photos/dIqOYAlXvik' },
};

export const trackerDilantha = {
  src: trackerDilanthaSrc,
  credit: { title: 'A man in a baseball cap, Gampaha, Sri Lanka', author: 'nipun dilshan', ...UNSPLASH, source: 'https://unsplash.com/photos/9gdgU6BQ3FE' },
};

// Every photo shown on the site, for the credits page. leopardAvatar is a crop of
// leopardPortrait and shares its credit, so it is not listed separately.
export const allPhotos = [
  heroLeopard, leopardMorning, leopardPortrait, leopardYala,
  elephantHerd, elephantTrack, elephantRock, slothBear, peacock, crocodile, spottedDeer, deerWalking,
  jeepOpenRoof, jeepHardtop, jeepConvoy, jeepTrackView,
  yalaDusk, yalaLagoonSunset,
  trackerKasun, trackerNuwan, trackerDilantha,
];
