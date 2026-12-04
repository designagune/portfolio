(() => {
  const tile = document.querySelector('.film-tile');
  const canvas = tile.querySelector('.film-canvas');
  const desk = tile.closest('.desk');
  const companionTile = desk.querySelector('.companion-tile');
  const context = canvas.getContext('2d');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  if (!context) return;

  const theme = getComputedStyle(tile);
  const filmBackground = theme.getPropertyValue('--surface').trim();
  const filmBorder = theme.getPropertyValue('--edge').trim();

  const surface = document.createElement('canvas');
  const gl = surface.getContext('webgl', {
    alpha: true,
    antialias: true,
    depth: true,
    preserveDrawingBuffer: true
  });

  const halfWidth = 41;
  const imageWidth = 2 * halfWidth * .74 * 16 / 9;
  const frameGap = 10;
  const filmTracks = [
    {
      desktop: [[.91, -.32, 1190], [.82, 1.31, 1390]],
      mobile: [[.92, -.34, 1030], [.82, 1.24, 1240]],
      banners: ['chronicles-battle', 'chronicles-demon', 'chronicles-continent', 'mir2m-gate', 'grandmaster-arena', 'grandmaster-battlefield'],
      speed: -46, bank: 6, clearance: 305, widthFactor: .77, light: .76, phase: 2.63
    },
    {
      desktop: [[.25, -.35, 1170], [.19, 1.26, 1120]],
      mobile: [[.18, -.33, 995], [.22, 1.28, 1120]],
      banners: ['mir2-roadmap', 'phantom-content', 'forgotten-story', 'mir2-growth', 'white-dragon-storybook', 'forgotten-inhabitants'],
      speed: 72, bank: -8, clearance: 257, widthFactor: .75, light: .75, phase: 4.28
    },
    {
      desktop: [[-.15, .16, 1150], [1.19, .08, 1310]],
      mobile: [[-.19, .13, 1040], [1.19, .09, 1130]],
      banners: ['class-warrior', 'class-taoist', 'class-mage', 'class-shadowmaster', 'grandmaster-winged-hero', 'grandmaster-crystal'],
      speed: -38, bank: 5, clearance: 274, widthFactor: .72, light: .70, phase: 1.12
    },
    {
      desktop: [[-.17, .52, 1220], [1.20, .51, 1055]],
      mobile: [[-.17, .56, 1080], [1.22, .80, 1080]],
      banners: ['grandmaster-preorder', 'chronicles-origin', 'phantom-intro', 'chronicles-fire', 'dark-oasis-return', 'grandmaster-fortress', 'grandmaster-ancient-ruins'],
      speed: 16, bank: -10, clearance: 213, widthFactor: .76, light: .67, phase: 3.75
    },
    {
      desktop: [[.08, 1.29, 800], [.65, -.34, 985]],
      mobile: [[.25, 1.29, 795], [.68, -.34, 990]],
      banners: ['dark-oasis', 'forgotten-depths', 'mir3-event', 'dungeon-beast', 'mir3-roadmap', 'forgotten-forest', 'maru-request', 'grandmaster-soul-orb', 'grandmaster-emblems'],
      speed: -68, bank: 7, clearance: 186, widthFactor: .83, light: .69, phase: 2.32
    },
    {
      desktop: [[-.18, .05, 595], [1.15, .64, 1100]],
      mobile: [[-.23, .23, 625], [1.23, .67, 990]],
      banners: ['return-event', 'phantom-world', 'anniversary', 'summer-event', 'collection', 'white-dragon-teaser', 'grandmaster-spirits', 'grandmaster-phoenix'],
      speed: 31, bank: -9, clearance: 244, widthFactor: .85, light: .74, phase: .70
    },
    {
      desktop: [[-.17, .76, 935], [1.23, .105, 407]],
      mobile: [[-.22, .97, 870], [1.25, .21, 400]],
      banners: ['warrior', 'grandmaster', 'warrior-launch', 'grandmaster-teaser', 'dragonkin', 'white-dragon', 'grandmaster-relic-blades', 'grandmaster-contents'],
      speed: 54, bank: 8, clearance: 0, widthFactor: 1.12, light: 1, phase: 5.34
    }
  ].map(track => ({ ...track, pitch: imageWidth * track.widthFactor + frameGap }));
  const bannerCount = filmTracks.reduce((total, track) => total + track.banners.length, 0);
  const atlasColumns = 8;
  const atlasRows = Math.ceil(bannerCount / atlasColumns);
  const atlasCellWidth = 256;
  const atlasCellHeight = 144;
  const atlas = new Image();
  atlas.src = '/assets/film-atlas.webp';
  let atlasReady = false;

  let scene;
  let outline;
  let titleShade;
  let edgeFades = [];
  let width = 0;
  let height = 0;
  let ratio = 1;
  let visible = false;
  let animation = 0;
  let lastFrame = 0;
  let elapsedSeconds = 0;
  let overlaySeconds = 0;
  let foregroundSeconds = 0;
  let cardHovered = false;
  let motion = 'rest';
  let phaseTime = 0;
  let overlayProgress = 0;
  let overlayOpacity = 1;
  let featured = false;
  let foregroundDistance = 0;

  const vertexSource = `
    attribute vec3 aPosition;
    attribute vec2 aTexCoord;
    attribute float aFacing;
    uniform vec2 uFocalScale;
    uniform float uDepthScale;
    uniform float uFarPlane;
    uniform float uSlide;
    uniform vec3 uWorldOffset;
    varying vec2 vTexCoord;
    varying float vFacing;

    void main() {
      vec3 position = (aPosition + uWorldOffset) * uDepthScale;
      float z = position.z;
      const float nearPlane = 60.0;
      float depth = ((uFarPlane + nearPlane) * z - 2.0 * uFarPlane * nearPlane) / (uFarPlane - nearPlane);
      gl_Position = vec4(position.x * uFocalScale.x + uSlide * z, position.y * uFocalScale.y, depth, z);
      vTexCoord = aTexCoord;
      vFacing = aFacing;
    }
  `;

  const fragmentSource = `
    precision mediump float;
    uniform sampler2D uAtlas;
    uniform vec2 uAtlasGrid;
    uniform vec2 uFrameRange;
    uniform vec2 uFilmLayout;
    uniform float uTravel;
    uniform float uPhase;
    uniform float uLight;
    uniform bool uSolidHoles;
    varying vec2 vTexCoord;
    varying float vFacing;

    void main() {
      float lane = vTexCoord.x - uTravel + uPhase;
      float along = fract(lane);
      float across = vTexCoord.y;
      float edge = min(across, 1.0 - across);
      float holeX = abs(fract(lane * uFilmLayout.y) - .5);
      float holeY = abs(edge - .068);
      if (length(vec2(max(holeX - .16, 0.0) * .145, max(holeY - .014, 0.0))) < .010) {
        if (!uSolidHoles) discard;
        gl_FragColor = vec4(vec3(.075), 1.0);
        return;
      }

      vec3 color = vec3(.139);
      if (edge < .016) color = vec3(.35);
      else if (edge < .025) color = vec3(.21);

      float aperture = uFilmLayout.x;
      if (across > .13 && across < .87 && abs(along - .5) < aperture) {
        float frame = uFrameRange.x + mod(floor(lane), uFrameRange.y);
        vec2 tile = vec2(mod(frame, uAtlasGrid.x), floor(frame / uAtlasGrid.x));
        vec2 samplePoint = (tile + vec2(
          mix(.006, .994, (along - .5 + aperture) / (2.0 * aperture)),
          mix(.005, .995, (across - .13) / .74)
        )) / uAtlasGrid;
        color = texture2D(uAtlas, samplePoint).rgb;
      }

      float light = (.68 + .32 * vFacing) * uLight;
      gl_FragColor = vec4(color * light, 1.0);
    }
  `;

  function outlineFor(turnX, turnY, notch) {
    const path = new Path2D();
    const radius = 15;
    if (!notch) {
      path.roundRect(.5, .5, width - 1, height - 1, radius);
      return path;
    }
    path.moveTo(radius, .5);
    path.arcTo(width - .5, .5, width - .5, turnY, radius);
    path.arcTo(width - .5, turnY, turnX, turnY, radius);
    path.arcTo(turnX, turnY, turnX, height - .5, 10);
    path.arcTo(turnX, height - .5, .5, height - .5, radius);
    path.arcTo(.5, height - .5, .5, .5, radius);
    path.arcTo(.5, .5, turnX, .5, radius);
    path.closePath();
    return path;
  }

  const cross = (a, b) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0]
  ];

  function unit(vector) {
    const length = Math.hypot(...vector) || 1;
    return vector.map(component => component / length);
  }

  function meshFor(points, focal, track) {
    const ribbonHalfWidth = halfWidth * track.widthFactor;
    const world = points.map(([x, y, z]) => [(x - .5) * width * z / focal, (y - .5) * height * z / focal, z]);
    const delta = world[1].map((value, axis) => value - world[0][axis]);
    const tangent = unit(delta);
    const across = unit([-tangent[1], tangent[0], 0]);
    const binormal = cross(tangent, across);
    const bank = track.bank * Math.PI / 180;
    const side = across.map((value, axis) => value * Math.cos(bank) + binormal[axis] * Math.sin(bank));
    const facing = Math.abs(cross(tangent, side)[2]);
    const length = Math.hypot(...delta);
    const vertices = [];
    world.forEach((position, index) => {
      for (const edge of [-1, 1]) {
        vertices.push(
          ...position.map((value, axis) => value + side[axis] * ribbonHalfWidth * edge),
          index * length / track.pitch, (edge + 1) / 2, facing
        );
      }
    });
    return new Float32Array(vertices);
  }

  function separateDepth(vertices, nearestDepth) {
    let near = Infinity;
    let far = -Infinity;
    for (let index = 2; index < vertices.length; index += 6) {
      near = Math.min(near, vertices[index]);
      far = Math.max(far, vertices[index]);
    }
    // Scaling about the camera preserves the on-screen projection and clears the nearer strip.
    const scale = Math.max(1, nearestDepth / near);
    return { scale, farDepth: far * scale };
  }

  function makeScene() {
    function shader(type, source) {
      const compiled = gl.createShader(type);
      gl.shaderSource(compiled, source);
      gl.compileShader(compiled);
      if (!gl.getShaderParameter(compiled, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(compiled));
      }
      return compiled;
    }

    const program = gl.createProgram();
    const vertex = shader(gl.VERTEX_SHADER, vertexSource);
    const fragment = shader(gl.FRAGMENT_SHADER, fragmentSource);
    gl.attachShader(program, vertex);
    gl.attachShader(program, fragment);
    gl.linkProgram(program);
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program));
    }
    gl.useProgram(program);
    gl.enable(gl.DEPTH_TEST);
    gl.clearColor(0, 0, 0, 0);

    const attribute = name => gl.getAttribLocation(program, name);
    const uniform = name => gl.getUniformLocation(program, name);
    const position = attribute('aPosition');
    const uv = attribute('aTexCoord');
    const facing = attribute('aFacing');
    [position, uv, facing].forEach(index => gl.enableVertexAttribArray(index));
    const focalScale = uniform('uFocalScale');
    const depthScale = uniform('uDepthScale');
    const farPlane = uniform('uFarPlane');
    const slide = uniform('uSlide');
    const worldOffset = uniform('uWorldOffset');
    const frameRange = uniform('uFrameRange');
    const filmLayout = uniform('uFilmLayout');
    const phase = uniform('uPhase');
    const travelUniform = uniform('uTravel');
    const light = uniform('uLight');
    const solidHoles = uniform('uSolidHoles');
    const texture = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, texture);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.uniform1i(uniform('uAtlas'), 0);
    gl.uniform2f(uniform('uAtlasGrid'), atlasColumns, atlasRows);

    let frameStart = 0;
    const tracks = filmTracks.map(track => {
      const frameCount = track.banners.length;
      const placement = { ...track, frameStart, frameCount, buffer: gl.createBuffer(), depthScale: 1 };
      frameStart += frameCount;
      return placement;
    });
    const overlayWidth = .54;
    const overlayTracks = [5, 4, 3, 2].map(index => ({
      ...tracks[index], buffer: gl.createBuffer(), depthScale: 1,
      bank: 0, widthFactor: overlayWidth, pitch: imageWidth * overlayWidth + frameGap
    }));
    const foregroundWidth = 1.12885;
    const frontTrack = tracks.at(-1);
    const foreground = { ...frontTrack, buffer: gl.createBuffer(), depthScale: 1, bank: -38, speed: -frontTrack.speed, widthFactor: foregroundWidth, pitch: imageWidth * foregroundWidth + frameGap };
    const origin = [0, 0, 0];
    let entranceOffset = origin;

    function upload(track, vertices) {
      gl.bindBuffer(gl.ARRAY_BUFFER, track.buffer);
      gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);
    }

    function drawTrack(track, seconds, { slideBy = 0, brightness = 1, cover = false, offset = origin } = {}) {
      gl.bindBuffer(gl.ARRAY_BUFFER, track.buffer);
      gl.vertexAttribPointer(position, 3, gl.FLOAT, false, 24, 0);
      gl.vertexAttribPointer(uv, 2, gl.FLOAT, false, 24, 12);
      gl.vertexAttribPointer(facing, 1, gl.FLOAT, false, 24, 20);
      gl.uniform1f(depthScale, track.depthScale);
      gl.uniform1f(slide, slideBy);
      gl.uniform3fv(worldOffset, offset);
      gl.uniform2f(frameRange, track.frameStart, track.frameCount);
      gl.uniform2f(filmLayout, imageWidth * track.widthFactor / (2 * track.pitch), Math.round(track.pitch / (15.5 * track.widthFactor)));
      gl.uniform1f(phase, track.phase);
      gl.uniform1f(light, track.light * brightness);
      gl.uniform1i(solidHoles, Number(cover));
      gl.uniform1f(travelUniform, (seconds * track.speed / track.pitch) % track.frameCount);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }

    return {
      uploadAtlas() {
        gl.bindTexture(gl.TEXTURE_2D, texture);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas);
      },
      resize(notch, armHeight) {
        surface.width = canvas.width;
        surface.height = canvas.height;
        gl.viewport(0, 0, surface.width, surface.height);
        const focal = notch ? 402 : 320;
        gl.uniform2f(focalScale, 2 * focal / width, -2 * focal / height);
        let farDepth = 60;
        for (let index = tracks.length - 1; index >= 0; index--) {
          const track = tracks[index];
          const vertices = meshFor(notch ? track.desktop : track.mobile, focal, track);
          const placement = separateDepth(vertices, farDepth + track.clearance);
          track.depthScale = placement.scale;
          farDepth = placement.farDepth;
          upload(track, vertices);
        }
        const rowSpacing = height / overlayTracks.length;
        const rowDepth = 2 * halfWidth * overlayWidth * focal / (rowSpacing * 1.09);
        overlayTracks.forEach((track, index) => {
          const y = (index + .5) * rowSpacing / height;
          upload(track, meshFor([[-.19, y, rowDepth], [1.19, y, rowDepth]], focal, track));
        });
        const horizon = armHeight / height;
        const foregroundVertices = meshFor([[-.09, .87 * horizon, 193], [1.12, .37 * horizon, 1380]], focal, foreground);
        // Start beyond the far end of the same plane, so the strip grows as it approaches.
        entranceOffset = origin.map((_, axis) => (foregroundVertices[axis + 12] - foregroundVertices[axis]) * 1.4);
        upload(foreground, foregroundVertices);
        const entranceFar = Math.max(foregroundVertices[14], foregroundVertices[20]) + entranceOffset[2];
        gl.uniform1f(farPlane, Math.max(farDepth, entranceFar) + 144);
      },
      drawBase(coverage) {
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        tracks.forEach(track => drawTrack(track, elapsedSeconds, { brightness: 1 - .53 * coverage }));
      },
      drawOverlay() {
        gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
        overlayTracks.forEach((track, index) => {
          const progress = Math.max(0, Math.min(1, (overlayProgress - index * .14) / .58));
          if (progress === 0) return;
          const direction = index % 2 === 0 ? -1 : 1;
          drawTrack(track, overlaySeconds, { slideBy: direction * slideDistance * (1 - progress) ** 3, brightness: 1.12, cover: true });
        });
        if (featured) {
          gl.clear(gl.DEPTH_BUFFER_BIT);
          const offset = entranceOffset.map(component => component * foregroundDistance);
          drawTrack(foreground, foregroundSeconds, { offset });
        }
      }
    };
  }

  function fadeAtEdge(x, y, fadeWidth, fadeHeight, outerPoint, innerPoint) {
    const gradient = context.createLinearGradient(...outerPoint, ...innerPoint);
    gradient.addColorStop(0, filmBackground);
    gradient.addColorStop(1, 'transparent');
    return { x, y, fadeWidth, fadeHeight, gradient };
  }

  function render() {
    if (!outline) return;
    const coverage = overlayProgress * overlayOpacity;
    const captionOpacity = (1 - coverage).toFixed(3);
    if (tile.style.getPropertyValue('--film-caption-opacity') !== captionOpacity) {
      tile.style.setProperty('--film-caption-opacity', captionOpacity);
    }
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    context.clearRect(0, 0, width, height);
    context.save();
    context.clip(outline);
    context.fillStyle = filmBackground;
    context.fillRect(0, 0, width, height);

    if (scene) {
      scene.drawBase(coverage);
      context.drawImage(surface, 0, 0, width, height);
      if (coverage > 0) {
        scene.drawOverlay();
        context.globalAlpha = overlayOpacity;
        context.drawImage(surface, 0, 0, width, height);
      }
    } else if (atlasReady) {
      const panelWidth = Math.min(132, width / 3.4);
      const panelHeight = panelWidth * 9 / 16;
      for (let frame = 0; frame < Math.min(bannerCount, Math.ceil(width / (panelWidth + 7)) + 1); frame++) {
        const x = (panelWidth + 7) * frame - 12;
        const column = frame % atlasColumns;
        const row = Math.floor(frame / atlasColumns);
        context.drawImage(atlas, column * atlasCellWidth, row * atlasCellHeight, atlasCellWidth, atlasCellHeight, x, 65, panelWidth, panelHeight);
      }
    }
    context.globalAlpha = 1;
    for (const { x, y, fadeWidth, fadeHeight, gradient } of edgeFades) {
      context.fillStyle = gradient;
      context.fillRect(x, y, fadeWidth, fadeHeight);
    }
    context.fillStyle = titleShade;
    context.globalAlpha = 1 - coverage;
    context.fillRect(0, 0, 188, 53);
    context.restore();

    context.strokeStyle = filmBorder;
    context.lineWidth = 1;
    context.stroke(outline);
  }

  function resize() {
    const box = tile.getBoundingClientRect();
    const companion = companionTile.getBoundingClientRect();
    const gap = parseFloat(getComputedStyle(desk).gap);
    const notch = companion.top < box.bottom - 1 && companion.left > box.left;
    width = box.width;
    height = box.height;
    if (!width || !height) return;

    ratio = Math.min(devicePixelRatio || 1, 1.75);
    canvas.width = Math.ceil(width * ratio);
    canvas.height = Math.ceil(height * ratio);
    outline = outlineFor(companion.left - box.left - gap, companion.top - box.top - gap, notch);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const sideFade = Math.min(width * .1, 56);
    const topFade = Math.min(height * .12, 22);
    const bottomFade = Math.min(height * .16, 28);
    edgeFades = [
      fadeAtEdge(0, 0, sideFade, height, [0, 0], [sideFade, 0]),
      fadeAtEdge(width - sideFade, 0, sideFade, height, [width, 0], [width - sideFade, 0]),
      fadeAtEdge(0, 0, width, topFade, [0, 0], [0, topFade]),
      fadeAtEdge(0, height - bottomFade, width, bottomFade, [0, height], [0, height - bottomFade]),
    ];

    titleShade = context.createLinearGradient(0, 0, 188, 53);
    titleShade.addColorStop(0, filmBackground);
    titleShade.addColorStop(.42, filmBackground);
    titleShade.addColorStop(1, 'transparent');
    scene?.resize(notch, notch ? companion.top - box.top - gap : height);
    render();
  }

  const phaseDurations = { arrange: .57, enter: .43, leave: .25 };
  const nextPhase = { arrange: 'enter', enter: 'hold' };
  const slideDistance = 2.8;

  function switchMotion(next) {
    motion = next;
    phaseTime = 0;
  }

  function resetMotion() {
    switchMotion('rest');
    overlayProgress = foregroundDistance = 0;
    overlayOpacity = 1;
    featured = false;
  }

  function advanceMotion(delta) {
    const active = cardHovered && !reducedMotion.matches;
    if (motion === 'rest' && active) switchMotion('arrange');
    if (!active && motion !== 'rest' && motion !== 'leave') switchMotion('leave');

    phaseTime += delta;
    const duration = phaseDurations[motion];
    const progress = duration ? Math.min(1, phaseTime / duration) : 0;
    elapsedSeconds += delta;
    if (motion === 'leave') {
      overlayOpacity = 1 - progress * progress * (3 - 2 * progress);
      overlaySeconds += delta * 1.45;
      foregroundSeconds += delta * .34;
      if (progress === 1) resetMotion();
      return;
    }
    overlayProgress = { rest: 0, arrange: progress }[motion] ?? 1;
    featured = motion === 'enter' || motion === 'hold';
    foregroundDistance = motion === 'enter' ? (1 - progress) ** 3 : 0;

    overlaySeconds += delta * ({ arrange: 2.8, enter: 1.85, hold: 1.45 }[motion] ?? 1);
    foregroundSeconds += delta * ({ enter: .34 + 2.4 * (1 - progress) ** 2, hold: .34 }[motion] ?? 1);

    if (duration && progress === 1) {
      switchMotion(nextPhase[motion]);
    }
  }

  function animate(now) {
    if (now - lastFrame >= 30) {
      if (lastFrame) advanceMotion(Math.min(now - lastFrame, 64) / 1000);
      lastFrame = now;
      render();
    }
    animation = requestAnimationFrame(animate);
  }

  function updatePlayback() {
    const shouldRun = !!scene && !reducedMotion.matches && visible && !document.hidden;
    if (shouldRun && !animation) {
      lastFrame = 0;
      animation = requestAnimationFrame(animate);
    } else if (!shouldRun && animation) {
      cancelAnimationFrame(animation);
      animation = 0;
    }
  }

  function initializeScene() {
    if (!gl || !atlasReady || gl.isContextLost()) return;
    try {
      scene = makeScene();
      scene.uploadAtlas();
    } catch (error) {
      scene = null;
      console.warn('Film scene:', error);
    }
  }

  surface.addEventListener('webglcontextlost', event => {
    event.preventDefault();
    scene = null;
    updatePlayback();
    render();
  });
  surface.addEventListener('webglcontextrestored', () => {
    initializeScene();
    resize();
    updatePlayback();
  });
  desk.addEventListener('pointermove', event => {
    const box = canvas.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    cardHovered = event.pointerType === 'mouse' &&
      !event.target.closest('.tabs-tile') &&
      !!outline && context.isPointInPath(outline, x * ratio, y * ratio);
  });
  desk.addEventListener('pointerleave', () => { cardHovered = false; });
  window.addEventListener('scroll', () => { cardHovered = false; }, { passive: true });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) {
      resetMotion();
      render();
    }
    updatePlayback();
  });
  document.addEventListener('visibilitychange', updatePlayback);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    updatePlayback();
  }).observe(tile);
  new ResizeObserver(resize).observe(desk);

  updatePlayback();
  resize();

  atlas.decode().then(() => {
    if (atlas.naturalWidth !== atlasColumns * atlasCellWidth || atlas.naturalHeight !== atlasRows * atlasCellHeight) {
      throw new Error('Film atlas dimensions do not match the frame grid');
    }
    atlasReady = true;
    initializeScene();
    resize();
    updatePlayback();
  }).catch(error => {
    console.warn('Film atlas:', error);
  });
})();
