const canvas = document.querySelector('.chart canvas');
  const ctx = canvas.getContext('2d');
  const left = 25, right = 825, base = 315;
  const curve = x => base - 250 * Math.exp(-0.5 * ((x - 434) / 140) ** 2);
  ctx.lineWidth = 1.4;
  ctx.strokeStyle = '#466279';
  for (let x = left; x <= right; x += 100) {
    ctx.beginPath(); ctx.moveTo(x, 28); ctx.lineTo(x, base); ctx.stroke();
  }
  for (let y = 55; y <= base; y += 65) {
    ctx.beginPath(); ctx.moveTo(left, y); ctx.lineTo(right, y); ctx.stroke();
  }
  const bandLeft = 285, bandRight = 583;
  ctx.beginPath();
  ctx.moveTo(bandLeft, base);
  for (let x = bandLeft; x <= bandRight; x += 1) ctx.lineTo(x, curve(x));
  ctx.lineTo(bandRight, base);
  ctx.closePath();
  ctx.fillStyle = '#8fe0cb55';
  ctx.fill();
  ctx.beginPath();
  ctx.setLineDash([7, 9]);
  ctx.strokeStyle = '#c8dce8';
  ctx.moveTo(434, 57); ctx.lineTo(434, base); ctx.stroke();
  ctx.setLineDash([]);
  ctx.beginPath();
  ctx.moveTo(left, curve(left));
  for (let x = left; x <= right; x += 1) ctx.lineTo(x, curve(x));
  ctx.strokeStyle = '#8fe0cb';
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.beginPath(); ctx.moveTo(left, base); ctx.lineTo(right, base);
  ctx.strokeStyle = '#c8dce8'; ctx.lineWidth = 1.6; ctx.stroke();
