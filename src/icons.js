const icons={
 play:'<path fill="currentColor" d="M5 3.5Q5 1 7.5 2.5l13 8Q23 12 20 13.7l-12.5 8Q5 23 5 20Z"/>',
 map:'<path d="M2 5l7-3 7 3 6-3v17l-6 3-7-3-7 3zM9 2v17m7-14v17"/>',
 pad:'<path d="M8 6h8q4 0 5 5l1 6q-.5 5-5 1l-2-2H9l-2 2q-4.5 4-5-1l1-6q1-5 5-5ZM6 11h4m-2-2v4m8-1h.15M18 10h.15"/>',
 full:'<path d="M9 3H3v6m12-6h6v6M3 15v6h6m6 0h6v-6"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>',
 pause:'<path stroke-width="4.6" d="M8 5v14m8-14v14"/>',
 audio:'<path d="M3 9v6h4l5 4V5L7 9ZM16 8q4 4 0 8m3-11q7 7 0 14"/>',
 mute:'<path d="M3 9v6h4l5 4V5L7 9Zm13 1 5 5m0-5-5 5"/>',
 gem:'<path fill="currentColor" d="m12 2 8 9-8 11-8-11Z"/><path stroke="#138eaa" stroke-width="1.3" d="m12 3-3 8 3 10 3-10zM4 11h16"/>',
 coin:'<circle cx="12" cy="12" r="10" fill="#f8a70a"/><path fill="#ffeb98" stroke="none" d="m12 5 4 7-4 7-4-7z"/>',
 timer:'<circle cx="12" cy="14" r="8.4"/><path d="M10 1.8h4m-2 4v-4m6 6 2.2-2.2M12 9v5l3 1.5"/>',
 bolt:'<path d="M14 2 4 14h7l-1 8 10-12h-7Z"/>',
 wing:'<path d="M21 4C8 4 3 7 4 20c3-1 6-1 8-4H8c3 0 7-1 9-5h-5q7-1 9-7Z"/>',
 shield:'<path d="m12 2 9 4q0 12-9 16Q3 18 3 6Z"/>',
 heart:'<path stroke="#ffffff8f" stroke-width="1.2" fill="currentColor" d="M12 21C-5 10 3-2 12 6 21-2 29 10 12 21Z"/>',
 compass:'<circle cx="12" cy="12" r="10"/><path d="m17.5 6.5-3.3 7.7-7.7 3.3 3.3-7.7z"/>',
 sun:'<circle cx="12" cy="12" r="4.6"/><path d="M12 1v2.5M1 12h2.5M12 23v-2.5M23 12h-2.5M4 4l1.8 1.8M20 4l-1.8 1.8M20 20l-1.8-1.8M4 20l1.8-1.8"/>',
 dusk:'<path d="M2 16h20M6 16a6 6 0 1 1 12 0M8 20h8M2 8l2 1.7M22 8l-2 1.7M12 2v3"/>',
 night:'<path d="M21 14A9.5 9.5 0 1 1 10 3a8.5 8.5 0 0 0 11 11Zm-3-11v6m-3-3h6"/>',
 lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M7 10V7a5 5 0 0 1 10 0v3"/>',
 arrow:'<path d="m9 5 7 7-7 7"/>',
 flag:'<path d="M5 22V3q5-3 8 0t8 0v11q-6 2-9 0t-7 0"/>',
 star:'<path d="m12 2 3 6.5 7 1-5 5 1.3 7-6.3-3.3-6.3 3.3 1.3-7-5-5 7-1Z"/>',
 again:'<path d="M3 10a9 9 0 1 1 0 6m0-12v6h6"/>',
 home:'<path d="m2 11 10-9 10 9m-17-2v12h14V9m-9 12v-7h4v7"/>'
}
export const icon=(name,cls='')=>'<svg viewBox="0 0 24 24" class="'+cls+'" fill="none" stroke="currentColor" stroke-width="2.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[name]+'</svg>'

