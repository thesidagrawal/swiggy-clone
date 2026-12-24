export const CDN_URL = 'https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_1024/';

// Requests go through the Vite dev proxy (see vite.config.js), which forwards
// /swiggy/* to https://www.swiggy.com/*
const LAT = 28.6456464;
const LNG = 77.2174193;

export const RESTAURANT_LIST_URL = `/swiggy/dapi/restaurants/list/v5?lat=${LAT}&lng=${LNG}&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING`;

// The desktop /dapi/menu endpoint is now behind an AWS WAF JS challenge,
// so use the mobile /mapi endpoint, which returns the same payload.
export const MENU_URL = `/swiggy/mapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=${LAT}&lng=${LNG}&restaurantId=`;
