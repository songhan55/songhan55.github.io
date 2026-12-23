// Plan view of the original simulation's calm-water samples. Each pair is a
// vessel-local coordinate, with +x toward the bow and +y away from the quay.
function attachBerthStudy(panel, data, tr) {
  const ships = {
    admin: tr(['관공선', 'Government vessel']),
    fireboat: tr(['소방선', 'Fireboat']),
    patrol: tr(['순찰선', 'Patrol boat'])
  };
  const limit = data.start + data.step * (data.ships.admin.contact.length - 1);
  panel.innerHTML = `
    <div class="berth-head">
      <h4 id="berth-title">${tr(['접안각과 예상 접촉점', 'Angle and contact point'])}</h4>
      <select id="berth-ship" aria-label="${tr(['선박 종류', 'Vessel type'])}">
        ${Object.entries(ships).map(([id, name]) => '<option value="' + id + '">' + name + '</option>').join('')}
      </select>
    </div>
    <svg class="berth-plan" viewBox="0 0 660 300" role="img" aria-labelledby="berth-title" aria-describedby="berth-result">
      <defs>
        <pattern id="berth-grid" width="30" height="30" patternUnits="userSpaceOnUse">
          <path d="M30 0H0V30" stroke="#12648b" stroke-opacity=".14" fill="none"/>
        </pattern>
      </defs>
      <rect width="660" height="300" fill="#e5f4fa"/>
      <rect width="660" height="255" fill="url(#berth-grid)"/>
      <rect y="255" width="660" height="45" fill="#324c65"/>
      <path d="M0 260H660" stroke="#d5e3ea" stroke-dasharray="20 12" stroke-width="3"/>
      <text x="330" y="289" fill="#fff">${tr(['부두', 'Quay'])}</text>
      <g class="berth-hull">
        <polygon fill="#fff" stroke="#155689" stroke-linejoin="round" stroke-width="4"/>
        <path d="M-96 0H96" stroke="#6594bd" stroke-width="2.5" stroke-dasharray="9 7"/>
        <path d="M155 -8L166 0L155 8" stroke="#155689" stroke-width="3.5" fill="none"/>
        <circle r="5" fill="#155689"/>
        <text x="-185" y="8" fill="#153e5f">${tr(['선미', 'Stern'])}</text>
        <text x="125" y="8" fill="#153e5f">${tr(['선수', 'Bow'])}</text>
      </g>
      <g class="berth-point">
        <line x1="0" x2="0" y1="0" stroke="#ba234a" stroke-width="3" stroke-dasharray="6 5"/>
        <circle r="10" fill="#b4113c" stroke="#fff" stroke-width="3"/>
        <text x="24" y="8" fill="#a10a36" stroke="white" stroke-width="5" paint-order="stroke">P</text>
      </g>
    </svg>
    <div class="berth-control">
      <label for="berth-angle">${tr(['접안각', 'Angle'])} <b id="berth-value"></b></label>
      <input id="berth-angle" type="range" min="${data.start}" max="${limit}" step="${data.step}" value="-7.5"
        aria-describedby="berth-help">
      <output id="berth-result" for="berth-angle berth-ship"></output>
    </div>
    <div id="berth-help">${tr(['선박 종류와 각도를 바꿔 보세요. 파도가 없는 조건에서 세 모델의 길이를 약 35.74 m로 맞춰 비교했습니다.', 'Choose a vessel and change its angle. The comparison uses still water and a common model length of about 35.74 m.'])}</div>`;

  const ship = panel.querySelector('select');
  const slider = panel.querySelector('input');
  const hull = panel.querySelector('.berth-hull');
  const marker = panel.querySelector('.berth-point');
  const output = panel.querySelector('output');
  const units = 15; // SVG units per metre. The quay front is 8 m below the centre.
  const cx = 330, cy = 255 - units * data.quayOffset;
  function update() {
    const angle = slider.valueAsNumber;
    const index = Math.round((angle - data.start) / data.step);
    const [x, y] = data.ships[ship.value].contact[index];
    const theta = angle * Math.PI / 180;
    const px = cx + units * (x * Math.cos(theta) - y * Math.sin(theta));
    const py = cy - units * (x * Math.sin(theta) + y * Math.cos(theta));
    hull.setAttribute('transform', 'translate(' + cx + ' ' + cy + ') rotate(' + -angle + ')');
    marker.setAttribute('transform', 'translate(' + px + ' ' + py + ')');
    marker.querySelector('line').setAttribute('y2', 255 - py);
    marker.querySelector('text').setAttribute('y', py > 237 ? -14 : 8);
    const degrees = (angle > 0 ? '+' : '') + angle.toFixed(1) + '°';
    panel.querySelector('#berth-value').textContent = degrees;
    slider.setAttribute('aria-valuetext', degrees);
    const distance = Math.abs(x).toFixed(1) + ' m';
    const position = Math.abs(x) < .05 ? tr(['선체 중앙', 'Midship']) :
      x > 0 ? tr(['중앙에서 선수 쪽 ' + distance, distance + ' forward of midship']) :
              tr(['중앙에서 선미 쪽 ' + distance, distance + ' aft of midship']);
    output.value = 'P · ' + position;
  }
  function selectShip() {
    const sides = data.ships[ship.value].sides;
    const upper = sides.map(([x, y]) => [units * x, -units * y]);
    const lower = upper.map(([x, y]) => [x, -y]).reverse();
    hull.querySelector('polygon').setAttribute('points', upper.concat(lower).join(' '));
    update();
  }
  ship.addEventListener('change', selectShip);
  slider.addEventListener('input', update);
  selectShip();
}
