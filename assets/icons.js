// Original Codex Kit symbols. Each fragment inherits the enclosing 24 × 24
// SVG's ink and rounded stroke. Solid silhouettes keep tiny app tiles legible.
window.kitIcons = (() => {
  const line = d => `<path d="${d}"/>`;
  const solid = d => `<path d="${d}" fill="currentColor" fill-rule="evenodd" stroke="none"/>`;
  const ring = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}"/>`;
  const dot = (x,y,r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="currentColor" stroke="none"/>`;
  const rect = (x,y,w,h,r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}"/>`;
  const slab = (x,y,w,h,r) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="currentColor" stroke="none"/>`;
  const circle = ring(12,12,9.5);
  const box = rect(2,4,20,16,3.4);
  const tick = 'M5 12.3 9.6 17 19.7 6.5';
  const folder = 'M2 8V7Q2 4 5 4H8Q9.2 4 10 5L11.4 6.5H19Q22 6.5 22 9.5V17Q22 20 19 20H5Q2 20 2 17Z';
  const sheet = 'M5 5Q5 2.1 8 2.1H14L19.5 7.6V19Q19.5 22 16.5 22H8Q5 22 5 19ZM13.8 2.4V6Q13.8 8 15.8 8H19';
  const magnifier = ring(10.2,10.2,7.5)+line('m15.65 15.65 5.7 5.7');
  const cameraCorners = line('M2.5 8V6Q2.5 2.5 6 2.5H8M16 2.5H18Q21.5 2.5 21.5 6V8M21.5 16V18Q21.5 21.5 18 21.5H16M8 21.5H6Q2.5 21.5 2.5 18V16');
  const brackets = line('M7.1 6.8 2.3 12 7.1 17.2M16.9 6.8 21.7 12 16.9 17.2');
  const flare = (x,y,r) => `<g transform="translate(${x} ${y}) scale(${r/10})">${solid('M-1-9Q0-11 1-9C2-3 3-2 9-1Q11 0 9 1C3 2 2 3 1 9Q0 11-1 9C-2 3-3 2-9 1Q-11 0-9-1C-3-2-2-3-1-9Z')}</g>`;
  const play = solid('M8.5 5.7Q8.5 4 10.1 4.9L20.1 11.1Q21.5 12 20.1 12.9L10.1 19.1Q8.5 20 8.5 18.3Z');
  const corner = line('M5.5 18.5 18.5 5.5M6 5.5H18.5V18');
  const narrow = line('M3 3 9.2 9.2M3.5 9.2H9.2V3.5M21 21 14.8 14.8M20.5 14.8H14.8V20.5');
  const pencil = line('M4 15.9 16.7 3.2Q18.2 1.7 19.7 3.2L20.8 4.3Q22.3 5.8 20.8 7.3L8.1 20 2.8 21.2ZM14.8 5.1 18.9 9.2');

  return {
    // Collections and categories
    'layout-grid': slab(2.4,2.4,8.3,8.3,2.4)+slab(13.3,2.4,8.3,8.3,2.4)+slab(2.4,13.3,8.3,8.3,2.4)+slab(13.3,13.3,8.3,8.3,2.4),
    star: line('M11.18 3Q12 1.1 12.82 3L15.25 8.5 21.2 9.1Q23.1 9.3 21.64 10.64L17.12 14.7 18.4 20.5Q18.8 22.3 17.15 21.35L12 18.25 6.85 21.35Q5.2 22.3 5.6 20.5L6.88 14.7 2.36 10.64Q.9 9.3 2.8 9.1L8.75 8.5Z'),
    history: line('M2.4 4.6V9H6.8M2.8 8.7A9.4 9.4 0 1 1 3 16M12 6.7V12L15.4 14.3'),
    'folder-closed': solid('M1.5 8V6.7Q1.5 3.6 4.6 3.6H8.3Q9.6 3.6 10.4 4.5L12 6.2H19.4Q22 6.2 22.5 8ZM1.5 9.7H22.5V17.3Q22.5 20.4 19.4 20.4H4.6Q1.5 20.4 1.5 17.3Z'),
    'list-checks': ring(5,5.5,2.2)+dot(5,12,3.05)+ring(5,18.5,2.2)+line('M11.2 5.5H21M11.2 12H21M11.2 18.5H18.4'),
    'code-xml': brackets+line('M14.1 4 9.9 20'),
    'git-branch': ring(6.2,4.7,2.5)+ring(6.2,19.3,2.5)+ring(17.8,6.2,2.5)+line('M6.2 7.2V16.8M6.2 16.5C7.1 10.6 17.8 15.6 17.8 8.7'),
    palette: solid('M12 1.8C5.8 1.8 1.5 6 1.5 12C1.5 17.6 5.5 21.8 10.3 22.1C13.3 22.2 14.2 20.9 13.3 18.5C12.6 16.4 14.3 15.8 16.4 15.8C20.6 15.8 22.5 14 22.5 10.9C22.5 5.9 18 1.8 12 1.8ZM4.1 12a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0-3.3 0ZM6.4 7.5a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0-3.3 0ZM11.5 6a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0-3.3 0ZM16 9.1a1.65 1.65 0 1 0 3.3 0a1.65 1.65 0 1 0-3.3 0Z'),
    film: slab(1.5,5,14.2,14,3.4)+solid('M17.5 9.3 21 6.6Q22.6 5.5 22.6 7.3V16.7Q22.6 18.5 21 17.4L17.5 14.7Z'),
    'file-text': solid('M4.1 5.5Q4.1 2 7.6 2H12.7V6.7Q12.7 9.2 15.2 9.2H20V18.5Q20 22 16.5 22H7.6Q4.1 22 4.1 18.5ZM14.4 2.4 19.6 7.6H15.4Q14.4 7.6 14.4 6.6ZM7 12H17V13.7H7ZM7 16.1H14.2V17.8H7Z'),
    'chart-no-axes-column': slab(2.1,12,5,9,1.55)+slab(9.5,3,5,18,1.55)+slab(16.9,7.4,5,13.6,1.55),
    megaphone: solid('M7.6 7.6C12.7 7.2 15 4.6 17.4 3.2Q18.5 2.5 18.5 4V18.4Q18.5 19.8 17.4 19.1C14.6 17.6 13 15.4 7.6 14.9ZM5.8 7.6V14.9H4.7Q1.2 14.9 1.2 11.2Q1.2 7.6 4.7 7.6ZM5 16.4H8.7L10.5 20.6Q10.9 21.9 9.4 21.9H8Q6.7 21.9 6.4 20.8Z')+line('M21.3 8.5Q23 11.2 21.3 13.9'),
    'settings-2': line('M2.3 5H11M19.5 5H21.7M2.3 12H4.5M13 12H21.7M2.3 19H11M19.5 19H21.7')+dot(15.2,5,3)+dot(8.8,12,3)+dot(15.2,19,3),
    'book-open': solid('M1.5 5Q5.5 2 11.1 5.2V20Q6.3 17 1.5 19.4ZM22.5 5Q18.5 2 12.9 5.2V20Q17.7 17 22.5 19.4Z'),
    puzzle: solid('M3.2 8Q3.2 5.8 5.4 5.8H9C7.1.3 16.1.3 14.2 5.8H16.2Q18.4 5.8 18.4 8V10C24 8 24 17.1 18.4 15.2V18.6Q18.4 20.8 16.2 20.8H13.9C16.1 15.4 7 15.4 9.2 20.8H5.4Q3.2 20.8 3.2 18.6V15.3C8.8 17.5 8.8 8.3 3.2 10.5Z'),

    // App tiles and tools
    'clipboard-list': line('M8.3 4.7H7.1Q4 4.7 4 7.8V18.4Q4 21.5 7.1 21.5H16.9Q20 21.5 20 18.4V7.8Q20 4.7 16.9 4.7H15.7M11.8 10.8H16.1M11.8 15.9H16.1')+slab(8,1.8,8,5.7,2.3)+dot(8,10.8,1.3)+dot(8,15.9,1.3),
    'scan-search': cameraCorners+ring(11,11,4.2)+line('M14 14 17.5 17.5'),
    shrink: narrow+line('M21 3 14.8 9.2M20.5 9.2H14.8V3.5M3 21 9.2 14.8M3.5 14.8H9.2V20.5'),
    image: box+dot(8,9.4,2)+solid('M2.5 17.5 7.4 13Q8 12.4 8.8 13.1L10.8 15 15 10.4Q16 9.2 17 10.5L21.4 15.2V17.3L19.6 19.6H4.6Z'),
    terminal: line('M3.5 5.2 10.5 12 3.5 18.8M12 18.8H21'),
    'square-terminal': box+line('M6.2 9 9.5 12 6.2 15M12.5 15H17.8'),
    'clock-3': circle+line('M12 5.8V12H16.8'),
    sparkles: flare(9.3,13,8.5)+flare(18.2,5.7,4.6)+flare(19.3,18.7,3.2),
    goal: circle+ring(12,12,5.1)+dot(12,12,1.8),
    gauge: line('M2.5 17.7C.3 10.2 4.9 4.6 12 4.6S23.7 10.2 21.5 17.7Q21 19 19.6 19H4.4Q3 19 2.5 17.7ZM12 15 17.5 9.5')+dot(12,15,2.1)+dot(6,12,1.1)+dot(11.7,8.5,1.1),
    'git-fork': ring(5,5,2.4)+ring(19,5,2.4)+ring(12,19,2.4)+line('M5 7.4V8.3C5 13 12 10.5 12 15V16.6M19 7.4V8.3C19 13 12 10.5 12 15'),
    'panels-top-left': box+line('M2.4 9.2H21.6M8.6 9.3V19.7'),
    clapperboard: line('M2.2 10H21.8V18.4Q21.8 21 19.2 21H4.8Q2.2 21 2.2 18.4ZM2.2 10 1.7 7.4Q1.3 5 3.7 4.6L17.8 2.4Q20.2 2 20.6 4.3L21 6.9ZM6.4 4.2 9.6 8.7M13.3 3.2 16.5 7.6')+solid('M10 12.2V18.7L15.8 15.5Z'),
    bug: rect(6,7.3,12,14,5.6)+line('M9 7.5Q9 4 12 4T15 7.5M9.7 4.5 8 2.6M14.3 4.5 16 2.6M6 12H18M12 12V21M6 10 2.5 7M6 14H2M6.5 17.5 3.4 20M18 10 21.5 7M18 14H22M17.5 17.5 20.6 20'),
    'file-plus-2': line(sheet+'M8.8 14.5H15.6M12.2 11.1V17.9'),
    'messages-square': line('M4 17V14Q2 13 2 10V8Q2 4 6.5 4H13Q17 4 17 8V10Q17 14 13 14H8ZM11.5 17.7H15.8L20 20.5V17.5Q22 16.5 22 14V11.5Q22 9 20 8.7'),
    boxes: line('M12 2 21.1 7V17L12 22 2.9 17V7ZM3.3 7.2 12 12 20.7 7.2M12 12V21.5M7.5 4.5 16.5 9.5'),
    bot: rect(3,6,18,14,5)+dot(8.5,13,1.8)+dot(15.5,13,1.8)+line('M12 6V2.3M1 12V15M23 12V15'),

    // Navigation and actions
    'panel-left': box+line('M9 4V20M5.3 8H5.6M5.3 11.5H5.6M5.3 15H5.6'),
    plus: line('M4 12H20M12 4V20'),
    menu: line('M3 6H21M3 12H21M3 18H16'),
    moon: solid('M20.7 15C12.5 16.9 7.5 10 10 3.2Q10.6 1.5 8.8 2.2A10.2 10.2 0 1 0 22 16.2Q22.6 14.6 20.7 15Z'),
    sun: ring(12,12,4.7)+line('M12 1.4V4M12 20V22.6M1.4 12H4M20 12H22.6M4.5 4.5 6.3 6.3M17.7 17.7 19.5 19.5M4.5 19.5 6.3 17.7M17.7 6.3 19.5 4.5'),
    'chevron-down': line('M5.2 8.7 12 15.7 18.8 8.7'),
    'chevron-left': line('M15.6 4.5 8.2 12 15.6 19.5'),
    'chevron-right': line('M8.4 4.5 15.8 12 8.4 19.5'),
    'chevrons-left': line('M11.8 5.5 5.3 12 11.8 18.5M19 5.5 12.5 12 19 18.5'),
    'chevrons-right': line('M5 5.5 11.5 12 5 18.5M12.2 5.5 18.7 12 12.2 18.5'),
    'arrow-up-right': corner,
    'arrow-right': line('M3.5 12H20.5M13.4 5 20.5 12 13.4 19'),
    'arrow-up': line('M12 20.5V3.5M5 10.6 12 3.5 19 10.6'),
    'external-link': line('M11.3 4.9H6Q2.8 4.9 2.8 8.1V18Q2.8 21.2 6 21.2H15.9Q19.1 21.2 19.1 18V12.7M11.3 12.7 21.5 2.5M14.8 2.5H21.5V9.2'),
    command: line('M8.8 8.8H5.7A3.1 3.1 0 1 1 8.8 5.7V18.3A3.1 3.1 0 1 1 5.7 15.2H18.3A3.1 3.1 0 1 1 15.2 18.3V5.7A3.1 3.1 0 1 1 18.3 8.8Z'),
    search: magnifier,
    x: line('M5.8 5.8 18.2 18.2M5.8 18.2 18.2 5.8'),
    copy: rect(7.4,7.6,13.1,14.1,3)+line('M4.2 16.2Q2.7 15.7 2.7 13.6V5.2Q2.7 2.3 5.6 2.3H13Q15.2 2.3 15.8 4.4'),
    check: line(tick),
    'check-check': line('M1.4 12.6 6.1 17.3 15.5 6.7M11.7 15.5 13.5 17.3 22.7 6.7'),
    'circle-check': circle+line('M7.5 12.1 10.6 15.1 16.8 8.6'),
    'circle-alert': circle+line('M12 6.9V12.6')+dot(12,16.5,1.22),
    'circle-help': circle+line('M9 9.1Q9.2 6.7 12 6.7C15.5 6.7 16 10.1 13.2 11.7Q12 12.3 12 13.6')+dot(12,17,1.17),
    info: circle+dot(12,7.5,1.25)+line('M10.4 11.2H12V17M10.4 17H13.8'),
    list: dot(3.8,6,1.4)+dot(3.8,12,1.4)+dot(3.8,18,1.4)+line('M8 6H21.3M8 12H21.3M8 18H21.3'),
    'list-filter': line('M2.5 6H21.5M6 12H18M9.5 18H14.5'),
    'sliders-horizontal': ring(8,7.5,2.65)+ring(16,16.5,2.65)+line('M2.2 7.5H5.3M10.7 7.5H21.8M2.2 16.5H13.3M18.7 16.5H21.8'),
    'rotate-ccw': line('M2.6 3.2V9.7H9.1M2.9 9.4A9.3 9.3 0 1 1 4.4 17.6'),
    'trash-2': line('M3 6H21M8.5 5.8V4Q8.5 2.3 10.2 2.3H13.8Q15.5 2.3 15.5 4V5.8M5.4 6.2 6.2 19.3Q6.3 21.5 8.5 21.5H15.5Q17.7 21.5 17.8 19.3L18.6 6.2M10 10V17.7M14 10V17.7'),
    pencil,
    slash: line('M16.6 3.5 7.4 20.5'),
    'star-off': line('M2.5 2.5 21.5 21.5M10 6.9 12 2.6 15.1 8.7 21.9 9.6 17.1 14M6.6 9 2.1 9.6 7.1 14.6 5.8 21 12 17.8 17.7 21'),

    // Additional symbols used by the command catalog
    'folder-code': line(folder+'M10 10 7.3 12.8 10 15.6M14 10 16.7 12.8 14 15.6'),
    'folder-plus': line(folder+'M12 9.5V16.5M8.5 13H15.5'),
    'folder-open': line('M2 17V6.3Q2 4 4.3 4H8.5L11.2 6.6H17Q19 6.6 19 8M2 17 4 12Q4.6 10.5 6 10.5H20Q22.7 10.5 22 13L20.5 18.1Q20 20 17.8 20H4.8Q2 20 2 17Z'),
    'folder-heart': line(folder)+solid('M12 17 8 13C5.6 10.1 9.9 7.2 12 10.7C14.1 7.2 18.4 10.1 16 13Z'),
    wrench: line('M3 17.7 11 9.7A6.1 6.1 0 0 1 18.5 2.5L14.3 6.8 17.2 9.7 21.5 5.5A6.1 6.1 0 0 1 14.3 13L6.3 21A2.3 2.3 0 0 1 3 17.7Z'),
    folders: line(folder+'M7 1.7H12L14.4 4H20'),
    'file-search': line(sheet)+ring(11.5,13.4,2.8)+line('M13.6 15.4 16 17.8'),
    'file-code-2': line(sheet+'M10.4 11.8 7.8 14.5 10.4 17.2M14 11.8 16.6 14.5 14 17.2'),
    'git-pull-request': ring(5,5,2.4)+ring(5,19,2.4)+ring(19,19,2.4)+line('M5 7.5V16.5M19 16.5V10Q19 5.2 14.2 5.2H11.5M14.5 2.2 11.5 5.2 14.5 8.2'),
    'search-x': magnifier+line('M8 8 12.4 12.4M8 12.4 12.4 8'),
    layers: line('M2 7 12 2 22 7 12 12ZM2 12 12 17 22 12M2 17 12 22 22 17'),
    'square-pen': line('M11.5 4H6Q2.8 4 2.8 7.2V18Q2.8 21.2 6 21.2H16.8Q20 21.2 20 18V12.5M8 16 9 12 18.4 2.6Q19.8 1.2 21.5 2.9Q23 4.4 21.4 6L12 15Z'),
    'notebook-pen': rect(4,2.5,16,19,3)+line('M2 7H6M2 12H6M2 17H6M10 16 10.6 13.1 15 8.7 17.3 11 12.9 15.4Z'),
    'arrow-down-wide-narrow': line('M5.5 3V21M2 17.5 5.5 21 9 17.5M10 5H22M10 10H19M10 15H16'),
    compass: circle+solid('M17.6 6.4 13.9 13.9 6.4 17.6 10.1 10.1Z'),
    'brain-circuit': line('M12 5.1C11 1 5 1.1 5 6.7C1 7.5 1 13.3 3.6 14.8C1.5 20.2 8.5 24 12 19V5.1ZM12 7H18V4M12 12H19M12 17H18V20')+dot(18,4,2)+dot(19,12,2)+dot(18,20,2),
    keyboard: box+line('M8 16H16M6 8H6.1M10 8H10.1M14 8H14.1M18 8H18.1M6 12H6.1M10 12H10.1M14 12H14.1M18 12H18.1'),
    monitor: rect(1.7,3,20.6,14,2.8)+line('M12 17V21M7.5 21H16.5'),
    laptop: rect(3.5,4,17,13,2.3)+line('M1.5 19.5H22.5'),
    play,
    'circle-play': circle+solid('M9.5 6.9 17.4 12 9.5 17.1Z'),
    filter: line('M2.5 4.5H21.5L14.3 13V19L9.7 21V13Z'),
    zap: solid('M14 2Q15.5.8 15.1 2.9L13.5 10H20Q21.5 10 20.5 11.4L10 22Q8.5 23.2 8.9 21.1L10.5 14H4Q2.5 14 3.5 12.6Z'),
    workflow: rect(2.5,2.5,7.5,7.5,2.4)+rect(14,14,7.5,7.5,2.4)+line('M6 10V14Q6 18 10 18H14'),
    'square-stack': rect(3,7.6,18,14,3.5)+line('M5.6 4.8H18.4M8.4 2H15.6'),
    'scan-text': cameraCorners+line('M7 8H17M7 12H17M7 16H13'),
    'minimize-2': narrow,
    'wand-sparkles': line('M2 19 14.4 6.6 17.4 9.6 5 22ZM11.6 9.4 14.6 12.4')+flare(6,6,4.2)+flare(19.6,16.3,3.2)+flare(19.6,3.4,2.8),
    brush: line('M10.6 12.3 18.4 3.2Q20.2 1.3 21.5 2.7Q22.9 4 21 6L12 13.7')+solid('M2 21C6 20 3.2 16 6.7 13C10 10.4 14.5 14.3 12.1 18.1C10.3 21 6.3 22 2 21Z'),
    tag: line('M3 3H12L22 13 13 22 3 12Z')+dot(8,8,1.9),
    eye: line('M1.5 12Q12-3 22.5 12Q12 27 1.5 12Z')+ring(12,12,3.6)
  };
})();
