// Free photos from Unsplash (src/assets/photos/credits.json). To use another photo, replace the file
// and keep its name. A photo never claims to be a repair made by the owner (RF-SITE-41).
import type { ImageMetadata } from 'astro';
import about from '../assets/photos/about.jpg';
import consolePhoto from '../assets/photos/console.jpg';
import contacts from '../assets/photos/contacts.jpg';
import home from '../assets/photos/home.jpg';
import laptop from '../assets/photos/laptop.jpg';
import other from '../assets/photos/other.jpg';
import phone from '../assets/photos/phone.jpg';
import services from '../assets/photos/services.jpg';
import smartwatch from '../assets/photos/smartwatch.jpg';
import tablet from '../assets/photos/tablet.jpg';
import type { DeviceId } from './site';

export const photos = { home, services, about, contacts };

export const devicePhotos: Record<DeviceId, ImageMetadata> = {
  phone,
  laptop,
  tablet,
  console: consolePhoto,
  smartwatch,
  other,
};
