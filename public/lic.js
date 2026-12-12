/* Ikon garis (gaya Casino Card): SVG satu warna mengikuti `color` CSS. Ganti warna lewat --u-ic di style.css. */
const P={
 play:'<path d="M8.5 5.8v12.4a.6.6 0 0 0 .9.5l10-6.2a.6.6 0 0 0 0-1L9.4 5.3a.6.6 0 0 0-.9.5z" fill="currentColor"/>',
 char:'<circle cx="12" cy="7.6" r="3.6"/><path d="M4.6 20.2c.7-4.1 3.5-6.3 7.4-6.3s6.7 2.2 7.4 6.3z"/>',
 pack:'<path d="M9.4 6.4V5.4a2.6 2.6 0 0 1 5.2 0v1"/><rect x="5" y="6.4" width="14" height="14" rx="4.2"/><path d="M9 13.2h6M9 17h6"/>',
 deck:'<rect x="4.2" y="6.2" width="10" height="13.6" rx="2" transform="rotate(-12 9.2 13)"/><rect x="9.8" y="4.2" width="10" height="13.6" rx="2" transform="rotate(10 14.8 11)"/><path d="M15 8.6l1.2 1.6-1.2 1.6-1.2-1.6z" fill="currentColor" stroke="none"/>',
 forge:'<path d="M3.5 9h14.2c1.8 0 3 .9 3 2.4-1.6.5-3.2.7-5 .7H14v2.6l1.8 2.4V19H8.2v-1.9L10 14.7v-2.6C7 12.1 4.6 11 3.5 9z"/><path d="M8.6 3.6l.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6z" stroke-width="1.2"/>',
 shop:'<path d="M5.4 8.2h13.2l-1 12H6.4z"/><path d="M9 8.2V6.8a3 3 0 0 1 6 0v1.4"/>',
 gacha:'<path d="M4 11.2a4.2 4.2 0 0 1 4.2-4.2h7.6A4.2 4.2 0 0 1 20 11.2z"/><rect x="4" y="11.2" width="16" height="8.8" rx="2"/><rect x="10.4" y="12.8" width="3.2" height="3.6" rx=".9"/><path d="M12 2.4v1.6M8.4 3.4l.8 1.2M15.6 3.4l-.8 1.2" stroke-width="1.3"/>',
 quest:'<rect x="5.4" y="5" width="13.2" height="16" rx="2.6"/><path d="M9 5V4h6v1M9.2 13.2l2.1 2.1 3.6-4"/>',
 gift:'<rect x="4" y="9.4" width="16" height="10.6" rx="2"/><path d="M3.4 9.4h17.2V6.6H3.4zM12 6.6V20"/><path d="M12 6.6c-.6-2.6-4.2-3-4.2-.7 0 1.1 1.6 1 4.2.7zm0 0c.6-2.6 4.2-3 4.2-.7 0 1.1-1.6 1-4.2.7z"/>',
 info:'<circle cx="12" cy="12" r="8.8"/><path d="M12 11v5.4"/><circle cx="12" cy="7.9" r="1" fill="currentColor" stroke="none"/>',
 log:'<path d="M12 6.6C10 5 7 4.6 3.8 5v13c3.2-.4 6.2 0 8.2 1.6 2-1.6 5-2 8.2-1.6V5C17 4.6 14 5 12 6.6zM12 6.6v13"/>',
 gear:'<path d="M18.66 10.21 21.28 10.53 21.28 13.47 18.66 13.79 17.98 15.45 19.60 17.53 17.53 19.60 15.45 17.98 13.79 18.66 13.47 21.28 10.53 21.28 10.21 18.66 8.55 17.98 6.47 19.60 4.40 17.53 6.02 15.45 5.34 13.79 2.72 13.47 2.72 10.53 5.34 10.21 6.02 8.55 4.40 6.47 6.47 4.40 8.55 6.02 10.21 5.34 10.53 2.72 13.47 2.72 13.79 5.34 15.45 6.02 17.53 4.40 19.60 6.47 17.98 8.55z"/><circle cx="12" cy="12" r="3"/>'
};
export const li=(n,c='')=>`<svg class="li ${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]||''}</svg>`;
