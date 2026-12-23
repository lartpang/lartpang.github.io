// Project illustrations. Geometry lives in this file; colours come from the site theme.
// Draw on a 400 × 220 sheet. Only the drawing functions below produce SVG markup.
const ProjectArt = (() => {
  const ink = 'var(--ink)', line = 'var(--line)', accent = 'var(--accent)';
  const paper = 'var(--paper)', raised = 'var(--raised)', rule = 'var(--rule)';
  const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
  const group = (transform, body) => `<g transform="${transform}">${body}</g>`;
  const path = (d, stroke = ink, width = 1.6, fill = 'none') =>
    `<path d="${d}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"/>`;
  const box = (x, y, w, h, fill = paper, stroke = ink, radius = 0) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" stroke="${stroke}" fill="${fill}"/>`;
  const oval = (x, y, rx, ry, stroke = line, fill = 'none', width = 1.3) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" stroke="${stroke}" stroke-width="${width}" fill="${fill}"/>`;
  const dot = (x, y, radius = 5, color = accent) => oval(x, y, radius, radius, 'none', color);
  const ring = (x, y, radius, stroke = line, fill) => oval(x, y, radius, radius, stroke, fill);
  const guide = d => `<g stroke-dasharray="3 5" opacity=".52">${path(d, line, 1)}</g>`;
  const cross = (x, y) => path(`M${x - 5} ${y}h10m-5 -5v10`, line, 1);
  const glyph = (x, y, value, size, color = ink) =>
    `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-family="var(--serif)" font-size="${size}">${value}</text>`;
  const rows = (x, y, width, n, gap = 9) => repeat(n, i =>
    path(`M${x} ${y + gap * i}h${width * (i === n - 1 ? .58 : i % 3 === 1 ? .88 : 1)}`, line, 1));
  const sheet = (x, y, w = 94, h = 120) =>
    group(`translate(${x} ${y})`, path(`M0 0H${w - 14}l14 14V${h}H0Z`, ink, 1.6, raised)
      + path(`M${w - 14} 0v14h14`) + rows(13, 26, w - 26, 3) + rows(13, 61, w - 26, Math.floor((h - 62) / 9)));
  const axis = (x, y, n, step) => path(`M${x} ${y}h${n * step}`, line, 1)
    + repeat(n + 1, i => path(`M${x + i * step} ${y}v${i % 5 ? 4 : 9}`, line, 1));
  const mountain = (x, y, w, h) => group(`translate(${x} ${y}) scale(${w / 120} ${h / 84})`,
    box(0, 0, 120, 84, raised) + dot(87, 23, 8)
    + path('M0 68L40 25L79 66M64 50L78 38L120 78M26 40L39 37L46 42L51 37')
    + path('M9 73H42M15 78H58', line, 1));

  const drawings = {
    // Tools
    web() {
      const node = (i, k) => {
        const t = i * Math.PI / 6, r = (1 + .07 * Math.sin(2 * t)) * k;
        return [200 + 111 * r * Math.cos(t), 110 + 75 * r * Math.sin(t)].map(v => +v.toFixed(2));
      };
      return repeat(12, i => path(`M200 110L${node(i, 1.13)}`, line, 1))
        + repeat(5, j => {
          const k = .17 + .19 * j;
          const arcs = repeat(12, i => `Q${node(i + .5, k * .83)} ${node(i + 1, k)}`);
          return path(`M${node(0, k)}${arcs}Z`, line, 1.15);
        })
        + dot(200, 110, 6, ink) + dot(...node(11, .74), 7) + ring(...node(11, .74), 13, accent);
    },
    timeline() {
      return axis(60, 175, 28, 10) + guide('M213 27V175')
        + repeat(4, i => {
          const x = [72, 144, 102, 225][i], y = 43 + i * 33, w = [98, 135, 118, 101][i];
          return path(`M60 ${y + 10}H340`, rule) + box(x, y, w, 20, i === 1 ? accent : raised, i === 1 ? accent : ink, 10)
            + dot(x + 10, y + 10, 3, i === 1 ? paper : ink);
        }) + path('M207 24h12l-6 9Z', accent, 1, accent);
    },
    shelf() {
      return path('M66 154H334L317 178H83ZM83 178V186H317V178', ink, 1.6, rule)
        + repeat(4, i => {
          const x = 99 + i * 37, y = [59, 35, 49, 67][i];
          return box(x, y, 32, 165 - y, raised) + box(x + 6, y + 9, 20, 29, i === 1 ? accent : paper, i === 1 ? accent : line)
            + ring(x + 16, 146, 5, ink);
        }) + group('rotate(-18 300 160)', box(270, 43, 30, 119, raised) + path('M270 57H300M270 62H300M270 147H300'));
    },
    clip() {
      return group('rotate(-8 191 115)', sheet(111, 48, 104, 130))
        + group('rotate(6 190 110)', sheet(144, 42, 107, 137))
        + group('rotate(24 254 106)', path('M229 76V131a26 26 0 0 0 52 0V52a18 18 0 0 0-36 0V127a10 10 0 0 0 20 0V68', paper, 10)
          + path('M229 76V131a26 26 0 0 0 52 0V52a18 18 0 0 0-36 0V127a10 10 0 0 0 20 0V68', accent, 4));
    },
    registry() {
      return path('M118 110H179M179 46V174M179 46H253M179 110H253M179 174H253')
        + box(76, 88, 65, 44, raised) + path('M93 100H124M93 110H124M93 120H114', line)
        + repeat(3, i => {
          const y = 46 + 64 * i;
          return dot(179, y, 3.5, ink) + box(238, y - 19, 84, 38, raised)
            + ring(256, y, 7, i === 1 ? accent : ink, i === 1 ? accent : paper) + rows(273, y - 4, 37, 2);
        });
    },
    archive() {
      return path('M104 104L135 75H265L296 104Z', ink, 1.6, rule)
        + group('rotate(-8 195 112)', sheet(128, 35, 103, 103))
        + sheet(165, 43, 99, 101) + box(104, 104, 192, 74, raised)
        + box(164, 124, 72, 30) + path('M178 139H222', line)
        + path('M291 44V85M279 73L291 85L303 73', accent, 3);
    },
    verify() {
      return sheet(70, 48, 96, 122) + sheet(234, 48, 96, 122)
        + path('M85 92H142M252 119H313', accent, 5)
        + path('M142 92C188 92 209 119 252 119', accent, 1.8)
        + ring(200, 106, 21, accent, raised) + path('M189 106l8 8 15-17', accent, 3);
    },
    peek() {
      return box(68, 38, 264, 144, raised, ink, 5) + path('M68 57H332M215 57V182')
        + repeat(3, i => dot(80 + 9 * i, 48, 2, line)) + rows(88, 78, 106, 5) + rows(88, 132, 106, 4)
        + box(162, 81, 30, 12, accent, accent) + path('M192 87H234', accent, 2)
        + box(231, 73, 85, 88) + rows(241, 89, 65, 3) + rows(241, 123, 65, 4, 7);
    },
    download() {
      return repeat(3, i => {
        const x = 110 + i * 90, y = i === 1 ? 29 : 48;
        return box(x - 27, y, 54, 60, raised) + rows(x - 17, y + 14, 34, 4)
          + path(`M${x} ${y + 60}V154m-9 -9l9 9 9-9`, i === 1 ? accent : ink, i === 1 ? 3 : 1.6);
      }) + path('M70 150v26h260v-26', ink, 2) + dot(200, 176, 5);
    },
    typeset() {
      return box(58, 58, 117, 105, raised) + path('M58 76H175M70 91l6 5-6 5', ink)
        + rows(84, 96, 72, 3) + rows(70, 132, 81, 2)
        + box(225, 36, 114, 148, raised) + glyph(282, 108, '∑', 61) + rows(241, 126, 82, 5)
        + path('M148 110H249m-10 -9l10 9-10 9', accent, 2.6) + dot(148, 110, 5);
    },
    margins() {
      return sheet(104, 32, 132, 156) + path('M210 46V174', rule)
        + repeat(3, i => {
          const y = 76 + i * 36;
          return path(`M171 ${y}H262`, line, 1) + dot(171, y, 4, i === 1 ? accent : ink)
            + ring(263, y, 10, i === 1 ? accent : line, i === 1 ? accent : raised)
            + glyph(263, y + 4, i + 1, 13, i === 1 ? raised : ink) + rows(282, y - 5, 40, 2);
        });
    },
    sessions() {
      const bubble = (x, y, right) => group(`translate(${x} ${y})`, path(right
        ? 'M0 0H92V57H82V71L65 57H0Z' : 'M0 0H92V57H27L10 71V57H0Z', ink, 1.6, raised) + rows(14, 18, 64, 3));
      return bubble(62, 45, false) + bubble(246, 99, true)
        + path('M172 69H285V86M275 76L285 86L295 76M229 135H116V119M106 129L116 119L126 129', accent, 2)
        + dot(172, 69, 4) + dot(229, 135, 4);
    },

    // Blogs and websites
    courtyard() {
      return guide('M49 175H352') + ring(200, 110, 79, line)
        + dot(237, 70, 18) + path('M53 148L136 90L186 130L244 102L336 160', line, 1.2)
        + path('M81 175V132H157V175M241 175V132H319V175M143 175V109H257V175', ink, 1.7, paper)
        + path('M113 116Q171 104 200 72Q229 104 287 116H113Z', ink, 1.6, raised)
        + path('M144 108H256M75 132H143M257 132H325M63 175H337M173 175V132H227V175M200 132V175')
        + repeat(2, i => box(98 + 174 * i, 142, 30, 18, raised) + path(`M${113 + 174 * i} 142v18`, line, 1))
        + dot(193, 155, 2.7) + dot(207, 155, 2.7);
    },
    conjecture() {
      return guide('M48 110H352M200 22V198') + ring(200, 110, 65)
        + repeat(3, i => group(`rotate(${i * 60} 200 110)`, oval(200, 110, 89, 32, line)))
        + path('M66 164L334 56', ink, 1.3) + ring(200, 110, 9, ink, raised)
        + dot(262, 85, 7) + ring(262, 85, 14, accent) + cross(93, 67) + cross(307, 153);
    },
    digest() {
      return repeat(4, i => group(`rotate(${i * 12 - 18} 200 179)`, sheet(146, 41, 108, 138)))
        + path('M284 112h44M306 90v44M292 98l28 28M292 126l28-28', accent, 1.7) + dot(306, 112, 7);
    },
    calendar() {
      return box(94, 43, 212, 139, raised, ink, 5) + path('M94 73H306')
        + repeat(5, i => path(`M${120 + i * 40} 33v20`, ink, 4))
        + repeat(28, i => {
          const x = 109 + (i % 7) * 27, y = 84 + Math.floor(i / 7) * 23;
          return box(x, y, 19, 16, i === 17 ? accent : i % 5 ? paper : rule, i === 17 ? accent : line, 2);
        });
    },
    lens() {
      return sheet(96, 41, 122, 138) + ring(218, 95, 49, ink, raised)
        + ring(218, 95, 43) + path('M252 130L305 181', ink, 7)
        + path('M202 74H194V115H202M234 74H242V115H234', line, 1.8)
        + path('M204 95L215 106L233 84', accent, 3.5);
    },
    atlas() {
      return guide('M200 12V208M72 110H328') + ring(200, 110, 82, ink, raised)
        + group('rotate(-18 200 110)', oval(200, 110, 56, 82) + oval(200, 110, 25, 82)
          + path('M118 110H282M133 62Q200 93 267 62M133 158Q200 127 267 158', line, 1))
        + path('M149 137Q185 -4 257 87Q271 123 227 157', accent, 2)
        + dot(149, 137) + dot(257, 87) + dot(227, 157) + ring(149, 137, 10, accent);
    },

    // Libraries
    overlap() {
      return cross(85, 39) + cross(315, 181) + guide('M85 39H315V181H85Z')
        + ring(164, 110, 62, ink) + ring(236, 110, 62, ink)
        + path('M200 59.52A62 62 0 0 1 200 160.48A62 62 0 0 1 200 59.52Z', accent, 1.5, accent)
        + repeat(9, i => {
          const y = i * 10 - 40, w = Math.sqrt(62 ** 2 - y ** 2) - 37;
          return path(`M${200 - w} ${110 + y}h${2 * w}`, paper, 1.1);
        });
    },
    evaluation() {
      return axis(80, 174, 24, 10) + path('M80 174V39') + guide('M80 130H320M80 85H320M80 40H320')
        + path('M80 174C151 174 112 68 320 65M80 174Q223 156 320 96', line, 1.4)
        + path('M80 174C101 44 173 40 320 40', accent, 2.5)
        + dot(80, 174, 4) + dot(320, 40) + dot(320, 65, 4, ink) + dot(320, 96, 4, ink);
    },
    balance() {
      return path('M200 58V176M162 176H238M185 176L200 139L215 176', ink, 2)
        + path('M91 74L309 42M104 72L62 142H146L104 72M296 44L254 114H338L296 44')
        + path('M62 142Q104 186 146 142ZM254 114Q296 158 338 114Z', ink, 1.6, raised)
        + box(90, 114, 28, 28, rule) + dot(296, 98, 15) + ring(200, 58, 8, ink, raised) + dot(200, 58, 3);
    },
    similarity() {
      return repeat(2, i => {
        const x = 62 + i * 148;
        return mountain(x, 69, 128, 90) + box(x + 19, 83, 45, 45, 'none', accent)
          + cross(x + 41, 105);
      }) + guide('M81 83V46H274V83M126 83V56H229V83') + dot(178, 46, 4);
    },
    transform() {
      return group('rotate(-16 125 112)', mountain(68, 71, 114, 80))
        + group('translate(340 71) scale(-1 1)', mountain(0, 0, 114, 80))
        + path('M150 45Q200 10 249 45m-15 1 15-1-4-14M249 176Q200 211 150 176m15-1-15 1 4 14', line, 1.6)
        + guide('M200 48V173');
    },
    descent() {
      const pts = [[89, 61], [273, 135], [157, 97], [225, 114], [194, 110]];
      return group('rotate(16 200 110)', repeat(7, i => oval(200, 110, 20 + 19 * i, 10 + 9 * i, line, 'none', 1)))
        + path('M' + pts.join('L'), ink, 2.1) + pts.map(([x, y], i) => dot(x, y, i === 4 ? 7 : 4.5, i === 4 ? accent : ink)).join('');
    },

    // Type and design
    specimen() {
      return axis(60, 172, 28, 10) + guide('M60 62H340M60 90H340M60 148H340M164 35V170M244 35V170')
        + glyph(108, 148, 'A', 120) + glyph(202, 148, 'a', 120, accent)
        + group('skewX(-12)', glyph(320, 148, 'a', 120)) + cross(60, 148) + cross(340, 148);
    },
    typeface() {
      return guide('M71 47H329M71 177H329M109 21V196M290 21V196')
        + glyph(200, 178, 'V', 188) + path('M96 47H301M171 177H228', line, 1)
        + path('M141 47L200 177L259 47', accent, 1.3)
        + dot(141, 47) + dot(259, 47) + dot(200, 177) + cross(109, 47) + cross(290, 47);
    },
    gallery() {
      return group('rotate(-13 155 126)', mountain(62, 63, 141, 99))
        + group('rotate(13 245 126)', mountain(197, 63, 141, 99))
        + box(122, 43, 156, 138, raised) + mountain(132, 53, 136, 96) + path('M172 165H228', line, 1);
    },
    editorial() {
      return rows(59, 56, 91, 6, 10) + rows(59, 125, 91, 5, 10)
        + path('M135 76C221 76 165 144 252 144M128 155C209 155 175 70 266 70', line, 1.3)
        + ring(272, 82, 47, ink) + path('M209 164L256 82L319 164Z', ink, 1.7, raised)
        + dot(266, 70, 14) + path('M198 174H345M287 101V184', line, 1);
    },

    // Lists and notes
    tensor() {
      return repeat(4, i => {
        const x = 97 + i * 32, y = 81 - i * 16;
        return group(`translate(${x} ${y}) skewY(12)`, box(0, 0, 112, 88, raised)
          + repeat(3, j => path(`M${28 * (j + 1)} 0v88M0 ${22 * (j + 1)}h112`, line, 1))
          + (i === 3 ? box(56, 22, 28, 22, accent, accent) : ''));
      });
    },
    masks() {
      return repeat(6, i => group(`translate(${62 + (i % 3) * 94} ${41 + Math.floor(i / 3) * 75})`,
        box(0, 0, 87, 63, raised)
        + group(`rotate(${i * 48} 44 31)`, path('M26 29C14 2 75 5 63 32S49 57 40 49S36 36 26 29Z',
          i === 4 ? accent : line, 1.3, i === 4 ? accent : rule))));
    },
    network() {
      const layer = (i, j) => [78 + 81 * i, 110 + (j - [1, 2, 1.5, .5][i]) * 34];
      const sizes = [3, 5, 4, 2];
      return repeat(3, i => repeat(sizes[i], j => repeat(sizes[i + 1], k =>
        path(`M${layer(i, j)}L${layer(i + 1, k)}`, rule, 1.8))))
        + path('M78 110L159 76L240 127L321 93', accent, 2.5)
        + sizes.map((n, i) => repeat(n, j => ring(...layer(i, j), 7, ink, j === [1, 1, 2, 0][i] ? accent : raised))).join('');
    },
    containers() {
      return repeat(6, i => {
        const x = 91 + (i % 3) * 68, y = 69 + Math.floor(i / 3) * 43;
        return group(`translate(${x} ${y})`, box(0, 0, 64, 39, i === 2 ? accent : raised)
          + repeat(7, j => path(`M${8 + j * 8} 5v29`, i === 2 ? paper : line, 1)));
      }) + path('M91 69l22-19H314L291 69M291 151l23-19V50M291 108l23-19M159 69l22-19M227 69l22-19')
        + repeat(3, i => path(`M65 ${166 + i * 8}q14 -7 28 0` + 't28 0'.repeat(9), line, 1));
    },
    activation() {
      return box(95, 39, 210, 142, raised) + path('M95 148L151 74L219 155M192 123L230 86L305 157', line, 1.3)
        + repeat(5, i => oval(153, 83, 10 + i * 10, 7 + i * 8, i < 3 ? accent : line))
        + dot(153, 83, 6) + guide('M153 22V198M65 83H335') + cross(305, 39) + cross(95, 181);
    },
    loop() {
      return path('M49 111H351m-11 -10 11 10-11 10M257 98V75C257 17 143 17 143 75V97m-9 -10 9 10 9-10', ink, 1.8)
        + box(122, 97, 156, 70, raised) + repeat(5, i => box(138 + i * 26, 112, 20, 40, i === 2 ? accent : paper, line))
        + dot(200, 31.5, 6) + guide('M200 167V194');
    },
  };

  // A stable, theme-aware fallback for entries without a selected illustration.
  function orbit(key) {
    let seed = 0;
    for (const ch of key) seed = (seed * 31 + ch.codePointAt(0)) >>> 0;
    return guide('M55 110H345') + repeat(5, i =>
      group(`rotate(${seed % 36 + i * 36} 200 110)`, oval(200, 110, 82, 18 + (seed + i * 7) % 25)))
      + dot(200, 110, 8) + cross(92, 110) + cross(308, 110);
  }

  function render(name, key) {
    const body = Object.hasOwn(drawings, name) ? drawings[name]() : orbit(key);
    return `<svg viewBox="0 0 400 220" aria-hidden="true" fill="none" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${body}</svg>`;
  }
  return { render, names: Object.keys(drawings) };
})();
