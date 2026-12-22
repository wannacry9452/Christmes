(function () {
      'use strict';

      // =========================================================================
      // CONFIG — Easy customization without touching animation code
      // =========================================================================
      const CONFIG = {
        startTitle: 'Энэ шөнө бага зэрэг үүлэрхэг байна...',
        startSubtitle: 'Салхины цаана юу нуугдаж байгаа бол?',
        startBtnText: 'Харцгаая',
        giftPromptText: 'Хайрцаг дээр дарж онгойлгоорой',
        letterGreeting: 'Үдшийн мэнд...',
        letterParagraphs: [
          'Энэ бол Сантагийн илгээж чамд бичсэн захидал шүү hh Өнгөрж байгаа жилдээ үнэхээр онц сайн, мундаг байсан болохүүр энэхүү бяцхан захиаг чамд хүргэе.',
          'Ирэх онд чамайг дулаахан өдрүүд, хөгжилтэй гэнэтийн бэлгүүд, бас инээмсэглэх шалтгаанууд, хүссэн ажлын байр, анд нөхдүүд зөндөө олон байгаасай гэж хүсье. Даарч болохгүй шүү, дулаахан хувцаслаж яваарай, гол нь бие шүү.',
          'Дипломоо сайн хамгаалаарай, амжилт хүсэе😉✌️'
        ],
        senderName: 'Wish you all the best egeenii james ✨',
        viewBouquetBtnText: 'Цэцгийг харах ✨',
        lookWindowBtnText: 'Цонхоор харах →',
        finaleTitle: 'Шинэ оны мэнд хүргэе!',
        finaleSubtitle: 'Ирэх онд ч гэсэн инээмсэглэх шалтгаан нь олон байг.',
        santaShoutText: 'Ho Ho Ho! Merry Christmas!',
        santaAudioSrc: 'ho-ho-ho-merry-christmas.mp3',
        portraitSrc: 'portrait.jpg',
        portraitDataFallback: 'data:image/jpeg;base64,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',
        santaAudioBtnText: 'Ho Ho Ho 🔊',
        replayBtnText: '↻ Дахин үзэх'
      };

      // Hydrate static UI text from CONFIG
      document.getElementById('startTitle').textContent = CONFIG.startTitle;
      document.getElementById('startSubtitle').textContent = CONFIG.startSubtitle;
      document.getElementById('startBtn').textContent = CONFIG.startBtnText;
      document.getElementById('giftPromptBtn').textContent = CONFIG.giftPromptText;
      document.getElementById('letterGreeting').textContent = CONFIG.letterGreeting;
      document.getElementById('letterSignature').textContent = '— ' + CONFIG.senderName;
      document.getElementById('viewBouquetBtn').textContent = CONFIG.viewBouquetBtnText;
      document.getElementById('lookWindowBtn').textContent = CONFIG.lookWindowBtnText;
      document.getElementById('finaleTitle').textContent = CONFIG.finaleTitle;
      document.getElementById('finaleSubtitle').textContent = CONFIG.finaleSubtitle;
      document.getElementById('santaAudioBtn').textContent = CONFIG.santaAudioBtnText;
      document.getElementById('replayBtn').textContent = CONFIG.replayBtnText;

      const letterBodyEl = document.getElementById('letterBody');
      CONFIG.letterParagraphs.forEach((txt) => {
        const p = document.createElement('p');
        p.textContent = txt;
        letterBodyEl.appendChild(p);
      });

      // =========================================================================
      // 1. HIGH-DPI CANVAS & RESPONSIVE PARALLAX
      // =========================================================================
      const canvas = document.getElementById('sceneCanvas');
      const ctx = canvas.getContext('2d');

      let W = window.innerWidth;
      let H = window.innerHeight;
      let DPR = Math.min(window.devicePixelRatio || 1, 2);

      function resizeCanvas() {
        W = window.innerWidth;
        H = window.innerHeight;
        DPR = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(W * DPR);
        canvas.height = Math.floor(H * DPR);
        ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
        initSceneAssets();
      }
      window.addEventListener('resize', resizeCanvas);

      const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
      window.addEventListener('pointermove', (e) => {
        pointer.targetX = (e.clientX / W - 0.5) * 2;
        pointer.targetY = (e.clientY / H - 0.5) * 2;
      });
      window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
          pointer.targetX = (e.touches[0].clientX / W - 0.5) * 2;
          pointer.targetY = (e.touches[0].clientY / H - 0.5) * 2;
        }
      }, { passive: true });

      // =========================================================================
      // 2. WEB AUDIO API (Music Box, Sleigh Bells, Swoosh) + WEB SPEECH API
      // =========================================================================
      const AudioEngine = {
        ctx: null,
        enabled: false,
        melodyTimer: null,
        noteIndex: 0,
        speechUnlocked: false,
        santaAudio: null,
        // Warm festive music-box arrangement of "We Wish You a Merry Christmas" (note, bass, duration ms)
        melody: [
          { n: 392.00, b: 196.00, d: 460 },
          { n: 523.25, b: 261.63, d: 460 },
          { n: 523.25, b: 0,      d: 260 },
          { n: 587.33, b: 0,      d: 260 },
          { n: 523.25, b: 0,      d: 260 },
          { n: 493.88, b: 0,      d: 260 },
          { n: 440.00, b: 220.00, d: 460 },
          { n: 440.00, b: 0,      d: 460 },
          { n: 440.00, b: 220.00, d: 460 },
          { n: 587.33, b: 293.66, d: 460 },
          { n: 587.33, b: 0,      d: 260 },
          { n: 659.25, b: 0,      d: 260 },
          { n: 587.33, b: 0,      d: 260 },
          { n: 523.25, b: 0,      d: 260 },
          { n: 493.88, b: 246.94, d: 460 },
          { n: 392.00, b: 0,      d: 460 },
          { n: 392.00, b: 196.00, d: 460 },
          { n: 659.25, b: 329.63, d: 460 },
          { n: 659.25, b: 0,      d: 260 },
          { n: 698.46, b: 0,      d: 260 },
          { n: 659.25, b: 0,      d: 260 },
          { n: 587.33, b: 0,      d: 260 },
          { n: 523.25, b: 261.63, d: 460 },
          { n: 440.00, b: 0,      d: 460 },
          { n: 392.00, b: 196.00, d: 260 },
          { n: 392.00, b: 0,      d: 260 },
          { n: 440.00, b: 220.00, d: 460 },
          { n: 587.33, b: 293.66, d: 460 },
          { n: 493.88, b: 246.94, d: 460 },
          { n: 523.25, b: 261.63, d: 920 }
        ],
        init() {
          if (this.ctx) return true;
          try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!AudioCtx) return false;
            this.ctx = new AudioCtx();
            return true;
          } catch (e) {
            return false;
          }
        },
        unlockSpeech() {
          if (this.speechUnlocked || !('speechSynthesis' in window)) return;
          try {
            const dummy = new SpeechSynthesisUtterance('');
            dummy.volume = 0;
            window.speechSynthesis.speak(dummy);
            this.speechUnlocked = true;
          } catch (e) {}
        },
        toggle() {
          if (!this.init()) return false;
          if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
          this.enabled = !this.enabled;
          this.updateIcons();
          if (this.enabled) {
            this.startMelody();
          } else {
            this.stopMelody();
            if (this.santaAudio) {
              this.santaAudio.pause();
              this.santaAudio.currentTime = 0;
            }
            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
          }
          return this.enabled;
        },
        enable() {
          if (!this.init()) return;
          if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
          this.unlockSpeech();
          if (!this.enabled) {
            this.enabled = true;
            this.updateIcons();
            this.startMelody();
          }
        },
        updateIcons() {
          document.getElementById('iconSoundOn').classList.toggle('hidden', !this.enabled);
          document.getElementById('iconSoundOff').classList.toggle('hidden', this.enabled);
        },
        playChime(freq, volume = 0.05, duration = 1.6) {
          if (!this.enabled || !this.ctx) return;
          try {
            const now = this.ctx.currentTime;
            const osc = this.ctx.createOscillator();
            const over = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(freq, now);
            over.type = 'triangle';
            over.frequency.setValueAtTime(freq * 2, now);
            gain.gain.setValueAtTime(0.0001, now);
            gain.gain.exponentialRampToValueAtTime(volume, now + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
            const overGain = this.ctx.createGain();
            overGain.gain.setValueAtTime(volume * 0.2, now);
            overGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.5);
            osc.connect(gain);
            over.connect(overGain);
            overGain.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start(now);
            over.start(now);
            osc.stop(now + duration + 0.05);
            over.stop(now + duration + 0.05);
          } catch (e) {}
        },
        playSwoosh() {
          if (!this.enabled || !this.ctx) return;
          try {
            const now = this.ctx.currentTime;
            const len = Math.floor(this.ctx.sampleRate * 0.9);
            const buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
            const data = buf.getChannelData(0);
            for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
            const src = this.ctx.createBufferSource();
            src.buffer = buf;
            const flt = this.ctx.createBiquadFilter();
            flt.type = 'bandpass';
            flt.frequency.setValueAtTime(280, now);
            flt.frequency.exponentialRampToValueAtTime(1400, now + 0.4);
            flt.frequency.exponentialRampToValueAtTime(240, now + 0.9);
            flt.Q.value = 1.6;
            const g = this.ctx.createGain();
            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime(0.055, now + 0.22);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);
            src.connect(flt);
            flt.connect(g);
            g.connect(this.ctx.destination);
            src.start(now);
          } catch (e) {}
        },
        playSleighBellJingle() {
          if (!this.enabled || !this.ctx) {
            return;
          }
          // Crisp rhythmic sleigh-bell sparkle
          const bells = [2093, 2637, 3136, 2637, 3520];
          bells.forEach((f, idx) => {
            setTimeout(() => this.playChime(f, 0.022, 0.45), idx * 95);
          });
        },
        playSparkleBurst() {
          if (!this.enabled || !this.ctx) return;
          [783.99, 987.77, 1174.66, 1567.98].forEach((f, idx) => {
            setTimeout(() => this.playChime(f, 0.045, 1.5), idx * 75);
          });
        },
        playFirework() {
          if (!this.enabled || !this.ctx) return;
          try {
            const now = this.ctx.currentTime;
            const length = Math.floor(this.ctx.sampleRate * 0.55);
            const buffer = this.ctx.createBuffer(1, length, this.ctx.sampleRate);
            const samples = buffer.getChannelData(0);
            for (let i = 0; i < length; i++) {
              const decay = 1 - i / length;
              samples[i] = (Math.random() * 2 - 1) * decay * decay;
            }

            const noise = this.ctx.createBufferSource();
            const filter = this.ctx.createBiquadFilter();
            const crackle = this.ctx.createGain();
            noise.buffer = buffer;
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(2200, now);
            filter.frequency.exponentialRampToValueAtTime(650, now + 0.5);
            crackle.gain.setValueAtTime(0.0001, now);
            crackle.gain.exponentialRampToValueAtTime(0.16, now + 0.012);
            crackle.gain.exponentialRampToValueAtTime(0.0001, now + 0.55);
            noise.connect(filter);
            filter.connect(crackle);
            crackle.connect(this.ctx.destination);
            noise.start(now);

            const boom = this.ctx.createOscillator();
            const boomGain = this.ctx.createGain();
            boom.type = 'sine';
            boom.frequency.setValueAtTime(125, now);
            boom.frequency.exponentialRampToValueAtTime(48, now + 0.3);
            boomGain.gain.setValueAtTime(0.12, now);
            boomGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.32);
            boom.connect(boomGain);
            boomGain.connect(this.ctx.destination);
            boom.start(now);
            boom.stop(now + 0.34);
          } catch (e) {}
        },
        playSantaGreeting() {
          if (!this.enabled) return;
          // 1) Sleigh bells sparkle
          this.playSleighBellJingle();

          // 2) Play custom MP3 audio ("ho-ho-ho-merry-christmas.mp3") with graceful fallback
          const playFallbackVoice = () => {
            setTimeout(() => this.playChime(196.0, 0.06, 0.45), 140);
            setTimeout(() => this.playChime(246.94, 0.06, 0.45), 340);
            setTimeout(() => this.playChime(293.66, 0.065, 0.65), 540);
            if ('speechSynthesis' in window) {
              try {
                window.speechSynthesis.cancel();
                const utter = new SpeechSynthesisUtterance('Ho ho ho! Merry Christmas!');
                utter.lang = 'en-US';
                utter.pitch = 0.72;
                utter.rate = 0.88;
                utter.volume = 0.95;
                const voices = window.speechSynthesis.getVoices() || [];
                const preferred = voices.find((v) => /en/i.test(v.lang) && /(male|daniel|david|alex|fred|george|oliver)/i.test(v.name))
                  || voices.find((v) => /en-US|en-GB/i.test(v.lang))
                  || voices[0];
                if (preferred) utter.voice = preferred;
                window.speechSynthesis.speak(utter);
              } catch (e) {}
            }
          };

          try {
            if (!this.santaAudio) {
              this.santaAudio = new Audio(CONFIG.santaAudioSrc);
              this.santaAudio.preload = 'auto';
              this.santaAudio.volume = 0.95;
            }
            this.santaAudio.currentTime = 0;
            const playPromise = this.santaAudio.play();
            if (playPromise && typeof playPromise.catch === 'function') {
              playPromise.catch(() => playFallbackVoice());
            }
          } catch (e) {
            playFallbackVoice();
          }
        },
        startMelody() {
          this.stopMelody();
          const step = () => {
            if (!this.enabled) return;
            const item = this.melody[this.noteIndex % this.melody.length];
            this.playChime(item.n, 0.09, 1.9);
            if (item.b > 0) this.playChime(item.b, 0.035, 2.4);
            this.noteIndex++;
            this.melodyTimer = setTimeout(step, item.d);
          };
          step();
        },
        stopMelody() {
          if (this.melodyTimer) {
            clearTimeout(this.melodyTimer);
            this.melodyTimer = null;
          }
        }
      };

      document.getElementById('audioToggle').addEventListener('click', () => AudioEngine.toggle());
      document.getElementById('santaAudioBtn').addEventListener('click', () => {
        if (!AudioEngine.enabled) AudioEngine.enable();
        AudioEngine.playSantaGreeting();
      });

      // =========================================================================
      // 3. SMOOTH SCENE TRANSITION ENGINE (Cross-fade + Eased Timers)
      // =========================================================================
      let scene = 1;
      let prevScene = 1;
      let sceneTime = 0;
      let transitionAlpha = 1; // 0 -> 1 cross-fade
      let globalTime = 0;
      let lastTimestamp = performance.now();

      let giftHitbox = { x: 0, y: 0, r: 95 };
      let giftLanded = false;
      let giftOpened = false;
      let giftPopProgress = 0;
      let bouquetRevealed = false;
      let bouquetProgress = 0;
      let bouquetDimAlpha = 0;
      let bouquetPollen = [];
      let santaShoutPlayed = false;
      let finaleFireworksPlayed = false;

      const ui = {
        scene1: document.getElementById('scene1Overlay'),
        scene5Prompt: document.getElementById('scene5Prompt'),
        scene5Letter: document.getElementById('scene5Letter'),
        scene5BouquetNext: document.getElementById('scene5BouquetNext'),
        scene6: document.getElementById('scene6Overlay'),
        dots: Array.from(document.querySelectorAll('#progressDots .dot'))
      };

      function easeOutCubic(t) { return 1 - Math.pow(1 - Math.max(0, Math.min(1, t)), 3); }
      function easeInOutCubic(t) {
        t = Math.max(0, Math.min(1, t));
        return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      }

      function updateUIForScene(s) {
        ui.scene1.className = `ui-layer ${s === 1 ? 'ui-visible' : 'ui-hidden'} fixed inset-0 z-30 flex flex-col items-center justify-end pb-12 sm:pb-16 md:pb-20 px-6 text-center`;
        ui.scene5Prompt.className = `ui-layer ${s === 5 && giftLanded && !giftOpened ? 'ui-visible' : 'ui-hidden'} fixed inset-x-0 bottom-10 sm:bottom-14 z-30 flex justify-center px-4 pointer-events-none`;
        ui.scene5Letter.className = `ui-layer ${s === 5 && giftOpened && giftPopProgress > 0.35 && !bouquetRevealed ? 'ui-visible' : 'ui-hidden'} fixed inset-0 z-30 flex items-end md:items-center justify-center md:justify-end p-4 sm:p-8 md:pr-10 lg:pr-16 pointer-events-none`;
        ui.scene5BouquetNext.className = `ui-layer ${s === 5 && bouquetRevealed && bouquetProgress >= 0.88 ? 'ui-visible' : 'ui-hidden'} fixed inset-x-0 bottom-8 sm:bottom-12 z-30 flex justify-center px-4 pointer-events-none`;
        ui.scene6.className = `ui-layer ${s === 6 && sceneTime > 0.7 ? 'ui-visible' : 'ui-hidden'} fixed inset-0 z-30 flex flex-col justify-between p-8 sm:p-14 md:p-16 pointer-events-none`;

        ui.dots.forEach((dot, idx) => {
          if (idx + 1 === s) {
            dot.className = 'dot w-5 h-2 rounded-full bg-amber-200 shadow-[0_0_10px_rgba(255,224,166,0.8)] transition-all duration-500';
          } else if (idx + 1 < s) {
            dot.className = 'dot w-2 h-2 rounded-full bg-amber-200/55 transition-all duration-500';
          } else {
            dot.className = 'dot w-1.5 h-1.5 rounded-full bg-white/25 transition-all duration-500';
          }
        });
      }

      function goToScene(next) {
        if (next === scene) return;
        prevScene = scene;
        scene = next;
        sceneTime = 0;
        transitionAlpha = 0;

        if (next === 1) {
          giftLanded = false;
          giftOpened = false;
          giftPopProgress = 0;
          bouquetRevealed = false;
          bouquetProgress = 0;
          bouquetDimAlpha = 0;
          bouquetPollen = [];
          santaShoutPlayed = false;
          finaleFireworksPlayed = false;
          stardust = [];
          burstParticles = [];
          fireworkParticles = [];
          shootingStars = [];
          resetClouds();
        }
        if (next === 2) AudioEngine.playSwoosh();
        if (next === 5) {
          giftLanded = false;
          giftOpened = false;
          giftPopProgress = 0;
          bouquetRevealed = false;
          bouquetProgress = 0;
          bouquetDimAlpha = 0;
          bouquetPollen = [];
        }
        if (next === 6) {
          santaShoutPlayed = false;
          finaleFireworksPlayed = false;
          AudioEngine.playSwoosh();
        }
        updateUIForScene(scene);
      }

      function openGift() {
        if (scene !== 5 || !giftLanded || giftOpened) return;
        giftOpened = true;
        giftPopProgress = 0;
        AudioEngine.playSparkleBurst();
        spawnGiftBurst();
        updateUIForScene(5);
      }

      function revealBouquet() {
        if (scene !== 5 || !giftOpened || bouquetRevealed) return;
        bouquetRevealed = true;
        bouquetProgress = 0;
        bouquetDimAlpha = 0;
        bouquetPollen = [];
        AudioEngine.playSparkleBurst();
        spawnGiftBurst();
        updateUIForScene(5);
      }

      // =========================================================================
      // 4. PROCEDURAL ASSETS (Stars, Clouds, Village Props, 5-Flower Bouquet)
      // =========================================================================
      let stars = [];
      let constellations = [];
      let snow = [];
      let clouds = [];
      let stardust = [];
      let burstParticles = [];
      let fireworkParticles = [];
      let shootingStars = [];
      let nextMeteorTimer = 1.2;

      let villageCabins = [];
      let decoratedTrees = [];
      let snowmen = [];
      let candyCanes = [];
      let lampPosts = [];
      let flowerBouquet = [];

      function initSceneAssets() {
        stars = [];
        const starCount = Math.min(220, Math.floor((W * H) / 5800));
        for (let i = 0; i < starCount; i++) {
          stars.push({
            x: Math.random() * W,
            y: Math.random() * H * 0.85,
            r: Math.random() * 1.65 + 0.4,
            alpha: Math.random() * 0.72 + 0.28,
            twinkleSpeed: Math.random() * 2 + 1,
            phase: Math.random() * Math.PI * 2,
            depth: Math.random() * 0.8 + 0.2
          });
        }

        constellations = [
          [
            { x: W * 0.14, y: H * 0.19 }, { x: W * 0.19, y: H * 0.15 },
            { x: W * 0.24, y: H * 0.21 }, { x: W * 0.29, y: H * 0.17 },
            { x: W * 0.34, y: H * 0.23 }
          ],
          [
            { x: W * 0.70, y: H * 0.14 }, { x: W * 0.77, y: H * 0.18 },
            { x: W * 0.83, y: H * 0.13 }, { x: W * 0.87, y: H * 0.22 },
            { x: W * 0.79, y: H * 0.25 }
          ]
        ];

        snow = [];
        const snowCount = Math.min(145, Math.floor(W / 8));
        for (let i = 0; i < snowCount; i++) {
          snow.push({
            x: Math.random() * W,
            y: Math.random() * H,
            r: Math.random() * 2.2 + 0.75,
            speedY: Math.random() * 32 + 18,
            speedX: (Math.random() - 0.5) * 18,
            sway: Math.random() * Math.PI * 2,
            alpha: Math.random() * 0.55 + 0.25
          });
        }

        resetClouds();

        const baseY = H * 0.81;
        villageCabins = [
          { x: W * 0.15, y: baseY + 14, w: 78, h: 52, wall: '#6e2c2c', roof: '#2d3f59', trim: '#f2e0c9' },
          { x: W * 0.31, y: baseY + 26, w: 66, h: 46, wall: '#2c5443', roof: '#3b4a62', trim: '#f2e0c9' },
          { x: W * 0.50, y: baseY + 8,  w: 122, h: 80, wall: '#7c4b2a', roof: '#24344d', trim: '#ffe6bd', isMain: true },
          { x: W * 0.69, y: baseY + 22, w: 74, h: 50, wall: '#5c3340', roof: '#2f415e', trim: '#f7e5cc' },
          { x: W * 0.85, y: baseY + 12, w: 68, h: 46, wall: '#314f5e', roof: '#213148', trim: '#f0dfca' }
        ];

        decoratedTrees = [
          { x: W * 0.05, y: baseY + 24, h: 74, w: 42 },
          { x: W * 0.23, y: baseY + 20, h: 64, w: 36 },
          { x: W * 0.39, y: baseY + 14, h: 72, w: 40 },
          { x: W * 0.61, y: baseY + 12, h: 78, w: 44 },
          { x: W * 0.77, y: baseY + 20, h: 64, w: 36 },
          { x: W * 0.94, y: baseY + 26, h: 74, w: 42 }
        ];

        snowmen = [
          { x: W * 0.27, y: baseY + 34, s: 0.95, scarf: '#d64545' },
          { x: W * 0.42, y: baseY + 26, s: 1.05, scarf: '#2e8b57' },
          { x: W * 0.64, y: baseY + 28, s: 0.92, scarf: '#e04f4f' }
        ];

        candyCanes = [
          { x: W * 0.44, y: baseY + 20, dir: 1, s: 1 },
          { x: W * 0.56, y: baseY + 20, dir: -1, s: 1 },
          { x: W * 0.195, y: baseY + 28, dir: -1, s: 0.8 },
          { x: W * 0.73, y: baseY + 32, dir: 1, s: 0.8 }
        ];

        lampPosts = [
          { x: W * 0.10, y: baseY + 24 },
          { x: W * 0.36, y: baseY + 28 },
          { x: W * 0.58, y: baseY + 24 },
          { x: W * 0.89, y: baseY + 26 }
        ];

        initFiveFlowerBouquet();
      }

      function createCloudMesh(cx, cy, scaleX, scaleY, dir) {
        const pts = [{ x: 0, y: 0 }];
        const rings = 2;
        for (let r = 1; r <= rings; r++) {
          const count = r === 1 ? 6 : 9;
          for (let i = 0; i < count; i++) {
            const a = (i / count) * Math.PI * 2 + r * 0.3;
            const jitter = 0.75 + Math.random() * 0.35;
            pts.push({
              x: Math.cos(a) * scaleX * (r / rings) * jitter,
              y: Math.sin(a) * scaleY * (r / rings) * jitter
            });
          }
        }
        const edges = [];
        for (let i = 0; i < pts.length; i++) {
          for (let j = i + 1; j < pts.length; j++) {
            if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) < Math.max(scaleX, scaleY) * 0.78) {
              edges.push([i, j]);
            }
          }
        }
        return { baseX: cx, baseY: cy, x: cx, y: cy, vx: 0, vy: 0, alpha: 0.92, pts, edges, driftPhase: Math.random() * Math.PI * 2, dir };
      }

      function resetClouds() {
        const moonX = W * 0.5;
        const moonY = H * 0.37;
        const s = Math.min(W, H);
        clouds = [
          createCloudMesh(moonX - s * 0.14, moonY - s * 0.03, s * 0.18, s * 0.085, -1),
          createCloudMesh(moonX + s * 0.13, moonY + s * 0.04, s * 0.19, s * 0.09, 1),
          createCloudMesh(moonX - s * 0.03, moonY + s * 0.09, s * 0.17, s * 0.075, -1),
          createCloudMesh(W * 0.15, H * 0.24, s * 0.14, s * 0.065, -1),
          createCloudMesh(W * 0.85, H * 0.27, s * 0.15, s * 0.07, 1)
        ];
      }

      // 6-Bloom Luminous Point-Cloud & Frosted-Velvet Bouquet (Precomputed for 60fps)
      let bouquetCloud = null;

      function initFiveFlowerBouquet() {
        // Deterministic PRNG so point-clouds are stable across resizes
        let seed = 20261222;
        function rand() {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          return seed / 4294967296;
        }
        function lerpColor(hexA, hexB, t) {
          const a = parseInt(hexA.slice(1), 16);
          const b = parseInt(hexB.slice(1), 16);
          const r = Math.round(((a >> 16) & 255) + (((b >> 16) & 255) - ((a >> 16) & 255)) * t);
          const g = Math.round(((a >> 8) & 255) + (((b >> 8) & 255) - ((a >> 8) & 255)) * t);
          const bl = Math.round((a & 255) + ((b & 255) - (a & 255)) * t);
          return `rgb(${r},${g},${bl})`;
        }

        // Helper to push a point into a bloom's point array: [x, y, size, color, alpha, twinklePhase]
        function addPt(arr, x, y, size, color, alpha = 0.9, tw = 0) {
          arr.push({ x, y, s: size, c: color, a: alpha, tw });
        }

        // 1. BUNDLED EMERALD POINT-LINE STEMS (converging to grip at (0, 32))
        const stemPoints = [];
        const stemTargets = [
          { x: 42, y: -195 },   // Sunflower
          { x: -68, y: -182 },  // Spider Lily
          { x: 88, y: -115 },   // Hydrangea
          { x: 0, y: -125 },    // Stargazer Lily
          { x: -66, y: -76 },   // Crimson Rose
          { x: 64, y: -72 }     // Dusty Pink Rose
        ];
        stemTargets.forEach((tg, idx) => {
          const endX = (idx - 2.5) * 4.2;
          const endY = 58 + (idx % 2) * 6;
          const ctrlX = tg.x * 0.42;
          const ctrlY = tg.y * 0.48 + 18;
          const steps = 95;
          for (let i = 0; i <= steps; i++) {
            const t = i / steps;
            const mt = 1 - t;
            const cx = mt * mt * tg.x + 2 * mt * t * ctrlX + t * t * endX;
            const cy = mt * mt * tg.y + 2 * mt * t * ctrlY + t * t * endY;
            const width = 4.2 - t * 1.4;
            for (let k = -1; k <= 1; k++) {
              const jx = (rand() - 0.5) * 1.6 + k * width * 0.55;
              const jy = (rand() - 0.5) * 1.6;
              const col = k === 0 ? '#56c260' : (k < 0 ? '#1c752b' : '#2d963e');
              addPt(stemPoints, cx + jx, cy + jy, 1.35 + rand() * 0.85, col, 0.78 + rand() * 0.2, rand() * 6.28);
            }
          }
        });

        // 2. SUNFLOWER (Back / Top Center-Right: (42, -205))
        const sunflowerPts = [];
        const sfCx = 42, sfCy = -205;
        const sfPetals = 24;
        for (let p = 0; p < sfPetals; p++) {
          const ang = (p / sfPetals) * Math.PI * 2 + (rand() - 0.5) * 0.05;
          const pLen = 58 + (p % 2) * 7;
          const pWid = 11.5;
          for (let i = 0; i < 42; i++) {
            const u = rand(); // along petal 0..1
            const v = (rand() - 0.5) * 2; // across petal -1..1
            const taper = Math.sin(Math.pow(u, 0.72) * Math.PI);
            const r = 20 + u * pLen;
            const lat = v * pWid * taper;
            const px = sfCx + Math.cos(ang) * r - Math.sin(ang) * lat;
            const py = sfCy + Math.sin(ang) * r + Math.cos(ang) * lat;
            const col = u < 0.28
              ? lerpColor('#b85d00', '#f29f05', u / 0.28)
              : lerpColor('#f29f05', '#ffd62e', (u - 0.28) / 0.72);
            addPt(sunflowerPts, px, py, 1.3 + rand() * 0.9, col, 0.82 + rand() * 0.16, rand() * 6.28);
          }
          // Bright golden tip rim
          for (let i = 0; i < 5; i++) {
            const u = 0.86 + rand() * 0.14;
            const r = 20 + u * pLen;
            const px = sfCx + Math.cos(ang) * r;
            const py = sfCy + Math.sin(ang) * r;
            addPt(sunflowerPts, px, py, 1.25, '#fff3a8', 0.9, rand() * 6.28);
          }
        }
        // Sunflower large dark espresso-brown center disk with golden-angle phyllotaxis
        const goldenAngle = Math.PI * (3 - Math.sqrt(5));
        for (let i = 0; i < 240; i++) {
          const frac = i / 240;
          const r = Math.sqrt(frac) * 25;
          const th = i * goldenAngle;
          const px = sfCx + Math.cos(th) * r;
          const py = sfCy + Math.sin(th) * r;
          const col = frac > 0.82 ? '#8a4b16' : (frac > 0.5 ? '#4a200d' : '#33160a');
          addPt(sunflowerPts, px, py, 1.45 + (1 - frac) * 0.7, col, 0.95, rand() * 6.28);
        }

        // 3. RED SPIDER LILY (Back / Top Left: (-68, -188))
        const spiderPts = [];
        const spiderFilaments = [];
        const spCx = -68, spCy = -188;
        // Curled wavy crimson petals
        for (let p = 0; p < 10; p++) {
          const baseAng = (p / 10) * Math.PI * 2 + 0.2;
          for (let i = 0; i < 55; i++) {
            const t = i / 55;
            const curl = Math.sin(t * Math.PI * 2.2) * 8;
            const ang = baseAng + t * 0.55;
            const r = 6 + t * 44;
            const px = spCx + Math.cos(ang) * r + Math.cos(ang + 1.57) * curl + (rand() - 0.5) * 4.5;
            const py = spCy + Math.sin(ang) * r + Math.sin(ang + 1.57) * curl + (rand() - 0.5) * 4.5;
            const col = t < 0.3 ? '#8f0710' : (t > 0.82 ? '#ff4d58' : '#e81b25');
            addPt(spiderPts, px, py, 1.25 + rand() * 0.8, col, 0.88, rand() * 6.28);
          }
        }
        // 16 long, ultra-thin sweeping arching red filaments reaching high above the sunflower
        for (let f = 0; f < 16; f++) {
          const spread = (f / 15) * Math.PI * 1.45 - Math.PI * 1.15;
          const len = 82 + rand() * 58;
          const archLift = -42 - rand() * 38;
          const ex = spCx + Math.cos(spread) * len;
          const ey = spCy + Math.sin(spread) * len * 0.72 + archLift * 0.45;
          const cx = spCx + Math.cos(spread) * len * 0.45;
          const cy = spCy + Math.sin(spread) * len * 0.35 + archLift;
          spiderFilaments.push({ sx: spCx, sy: spCy, cx, cy, ex, ey, tw: rand() * 6.28 });
        }

        // 4. BLUE-VIOLET HYDRANGEA (Mid Right: (88, -118))
        const hydrangeaPts = [];
        const hyCx = 88, hyCy = -118;
        const hyColors = ['#52d1ff', '#3f8ef2', '#7386e8', '#a076f9'];
        // Spherical dome packed with 38 tiny 4-petal florets
        for (let fl = 0; fl < 38; fl++) {
          const fr = Math.sqrt(fl / 38) * 52;
          const fAng = fl * goldenAngle;
          const fx = hyCx + Math.cos(fAng) * fr;
          const fy = hyCy + Math.sin(fAng) * fr * 0.92;
          // 3D spherical lighting: brighter top-left, deeper violet bottom-right
          const light = Math.max(0, Math.min(1, 0.65 - (fx - hyCx) / 95 - (fy - hyCy) / 95));
          const baseCol = hyColors[Math.min(3, Math.floor((1 - light) * 3.6 + (fl % 2) * 0.4))];
          const darkShadow = '#241c5e';
          for (let pet = 0; pet < 4; pet++) {
            const pAng = (pet / 4) * Math.PI * 2 + (fl * 0.7);
            for (let d = 0; d < 9; d++) {
              const u = rand();
              const v = (rand() - 0.5) * 2;
              const pr = 2 + u * 8.5;
              const pw = v * 4.2 * Math.sin(u * Math.PI);
              const px = fx + Math.cos(pAng) * pr - Math.sin(pAng) * pw;
              const py = fy + Math.sin(pAng) * pr + Math.cos(pAng) * pw;
              const col = u < 0.25 ? darkShadow : lerpColor(baseCol, '#e8f6ff', light * 0.45 * u);
              addPt(hydrangeaPts, px, py, 1.2 + rand() * 0.7, col, 0.85, rand() * 6.28);
            }
          }
          addPt(hydrangeaPts, fx, fy, 1.5, '#e0f7ff', 0.95, rand() * 6.28);
        }

        // 5. CENTER FOCAL POINT — MAGENTA-PINK STARGAZER LILY ((0, -128))
        const lilyPts = [];
        const lilyStamens = [];
        const liCx = 0, liCy = -128;
        for (let p = 0; p < 6; p++) {
          const ang = (p / 6) * Math.PI * 2 - Math.PI / 2;
          const pLen = 78;
          const pWid = 24;
          // Dense velvet petal body
          for (let i = 0; i < 210; i++) {
            const u = rand();
            const v = (rand() - 0.5) * 2;
            const env = Math.sin(Math.pow(u, 0.65) * Math.PI);
            const ripple = Math.sin(u * 14) * 1.6 * Math.abs(v);
            const r = 6 + u * pLen;
            const lat = v * pWid * env + ripple;
            const px = liCx + Math.cos(ang) * r - Math.sin(ang) * lat;
            const py = liCy + Math.sin(ang) * r + Math.cos(ang) * lat;

            let col;
            if (Math.abs(v) > 0.76 || u > 0.84) {
              col = lerpColor('#ff85b3', '#fff5f9', Math.min(1, (Math.abs(v) - 0.7) * 3.2 + (u > 0.84 ? 0.6 : 0)));
            } else {
              col = lerpColor('#e01453', '#ff70a6', Math.abs(v) * 0.8 + u * 0.3);
            }
            addPt(lilyPts, px, py, 1.3 + rand() * 0.85, col, 0.88, rand() * 6.28);
          }
          // Fine dark ruby speckles in center throat
          for (let s = 0; s < 22; s++) {
            const u = 0.14 + rand() * 0.52;
            const v = (rand() - 0.5) * 0.75;
            const env = Math.sin(Math.pow(u, 0.65) * Math.PI);
            const r = 6 + u * pLen;
            const lat = v * pWid * env;
            const px = liCx + Math.cos(ang) * r - Math.sin(ang) * lat;
            const py = liCy + Math.sin(ang) * r + Math.cos(ang) * lat;
            addPt(lilyPts, px, py, 1.45, '#4f031b', 0.92, 0);
          }
          // Bright frosted white/silver-pink ruffled outer rim
          for (let rim = 0; rim < 44; rim++) {
            const u = 0.12 + (rim / 44) * 0.88;
            const env = Math.sin(Math.pow(u, 0.65) * Math.PI);
            const r = 6 + u * pLen;
            [-1, 1].forEach((side) => {
              const lat = side * pWid * env;
              const px = liCx + Math.cos(ang) * r - Math.sin(ang) * lat;
              const py = liCy + Math.sin(ang) * r + Math.cos(ang) * lat;
              addPt(lilyPts, px, py, 1.35 + rand() * 0.6, '#fff7fb', 0.92, rand() * 6.28);
            });
          }
        }
        // 6 curving yellow-green stamens tipped with bright orange-amber anthers
        for (let st = 0; st < 6; st++) {
          const ang = (st / 6) * Math.PI * 2 - Math.PI / 2 + 0.3;
          const len = 34 + (st % 2) * 5;
          const ex = liCx + Math.cos(ang) * len;
          const ey = liCy + Math.sin(ang) * len - 4;
          const cx = liCx + Math.cos(ang) * len * 0.52;
          const cy = liCy + Math.sin(ang) * len * 0.52 - 10;
          lilyStamens.push({ sx: liCx, sy: liCy, cx, cy, ex, ey, tw: rand() * 6.28 });
        }

        // Helper for Layered Frosted-Velvet Roses
        function buildVelvetRose(rx, ry, radius, darkCol, midCol, lightCol, rimCol, hasGoldCenter) {
          const pts = [];
          const rings = 5;
          for (let ring = 0; ring < rings; ring++) {
            const ringFrac = ring / (rings - 1);
            const rBase = 5 + ringFrac * radius;
            const petCount = 4 + ring * 2;
            const ptsPerPet = 48 + ring * 18;
            for (let p = 0; p < petCount; p++) {
              const baseAng = (p / petCount) * Math.PI * 2 + ring * 0.65;
              const span = (Math.PI * 2 / petCount) * 1.15;
              for (let i = 0; i < ptsPerPet; i++) {
                const u = rand(); // radial depth within petal 0..1
                const v = (rand() - 0.5) * span;
                const ang = baseAng + v;
                const r = rBase * (0.58 + u * 0.52) + Math.cos(v * 2) * 3;
                const px = rx + Math.cos(ang) * r;
                const py = ry + Math.sin(ang) * r * 0.92;
                const col = u < 0.32
                  ? darkCol
                  : lerpColor(midCol, lightCol, (u - 0.32) / 0.68);
                addPt(pts, px, py, 1.3 + rand() * 0.8, col, 0.86 + rand() * 0.12, rand() * 6.28);
              }
              // Frosted white-pink particle rim along every petal ridge
              for (let rim = 0; rim < 22; rim++) {
                const v = ((rim / 21) - 0.5) * span * 0.96;
                const ang = baseAng + v;
                const r = rBase * 1.09 + Math.cos(v * 2) * 2.5;
                const px = rx + Math.cos(ang) * r + (rand() - 0.5) * 1.2;
                const py = ry + Math.sin(ang) * r * 0.92 + (rand() - 0.5) * 1.2;
                addPt(pts, px, py, 1.25 + rand() * 0.7, rimCol, 0.92, rand() * 6.28);
              }
            }
          }
          if (hasGoldCenter) {
            for (let g = 0; g < 22; g++) {
              const r = Math.sqrt(g / 22) * 7.5;
              const th = g * goldenAngle;
              addPt(pts, rx + Math.cos(th) * r, ry + Math.sin(th) * r, 1.45, '#ffe066', 0.96, rand() * 6.28);
            }
          }
          return pts;
        }

        // 6. FRONT / BOTTOM LEFT — DEEP CRIMSON ROSE ((-66, -78))
        const crimsonRosePts = buildVelvetRose(-66, -78, 44, '#5e0409', '#9c0913', '#d1111e', '#ffe4ee', false);

        // 7. FRONT / BOTTOM RIGHT — DUSTY PINK / ROSE-MAUVE ROSE ((64, -74))
        const dustyRosePts = buildVelvetRose(64, -74, 42, '#4a1420', '#8f384a', '#e07589', '#fff0f5', true);

        bouquetCloud = {
          stems: stemPoints,
          sunflower: sunflowerPts,
          spider: spiderPts,
          spiderFilaments,
          hydrangea: hydrangeaPts,
          lily: lilyPts,
          lilyStamens,
          crimsonRose: crimsonRosePts,
          dustyRose: dustyRosePts
        };
      }

      // =========================================================================
      // 4b. DREAMY POINT-CLOUD PORTRAIT (Offscreen Sobel + Elliptical Vignette)
      // =========================================================================
      let portraitParticles = [];
      let portraitReady = false;

      function initPointCloudPortrait(srcOverride) {
        const src = srcOverride || CONFIG.portraitSrc;
        if (!src) return;
        const isFallback = src === CONFIG.portraitDataFallback;
        const img = new Image();
        img.onerror = () => {
          if (!isFallback && CONFIG.portraitDataFallback) {
            initPointCloudPortrait(CONFIG.portraitDataFallback);
          } else {
            portraitReady = false;
            portraitParticles = [];
          }
        };
        img.onload = () => {
          try {
            const size = 200;
            const off = document.createElement('canvas');
            off.width = size;
            off.height = size;
            const octx = off.getContext('2d', { willReadFrequently: true });
            if (!octx) return;

            // Center-crop square from source image
            const side = Math.min(img.naturalWidth || img.width, img.naturalHeight || img.height);
            if (!side) return;
            const sx = ((img.naturalWidth || img.width) - side) * 0.5;
            const sy = ((img.naturalHeight || img.height) - side) * 0.42;
            octx.drawImage(img, sx, sy, side, side, 0, 0, size, size);

            const data = octx.getImageData(0, 0, size, size).data;
            const lumGrid = new Float32Array(size * size);
            for (let i = 0; i < size * size; i++) {
              const idx = i * 4;
              lumGrid[i] = (0.299 * data[idx] + 0.587 * data[idx + 1] + 0.114 * data[idx + 2]) / 255;
            }

            // Deterministic PRNG for stable scatter & palette variation
            let seed = 94521222;
            const rand = () => {
              seed = (seed * 1664525 + 1013904223) >>> 0;
              return seed / 4294967296;
            };

            const pts = [];
            const step = 2;
            const palette = ['#fff8eb', '#ffdca8', '#ffc2d4'];

            for (let y = 2; y < size - 2; y += step) {
              for (let x = 2; x < size - 2; x += step) {
                const nx = x / size;
                const ny = y / size;

                // Soft elliptical center mask around face, glasses, hair & fluffy coat
                const dx = (nx - 0.50) / 0.37;
                const dy = (ny - 0.53) / 0.44;
                const dist = Math.hypot(dx, dy);
                if (dist >= 1.0) continue;
                const mask = dist < 0.62 ? 1 : Math.pow(1 - (dist - 0.62) / 0.38, 1.5);

                // 3x3 Sobel edge magnitude
                const tl = lumGrid[(y - 1) * size + (x - 1)];
                const tc = lumGrid[(y - 1) * size + x];
                const tr = lumGrid[(y - 1) * size + (x + 1)];
                const ml = lumGrid[y * size + (x - 1)];
                const mr = lumGrid[y * size + (x + 1)];
                const bl = lumGrid[(y + 1) * size + (x - 1)];
                const bc = lumGrid[(y + 1) * size + x];
                const br = lumGrid[(y + 1) * size + (x + 1)];

                const gx = -tl - 2 * ml - bl + tr + 2 * mr + br;
                const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
                const edge = Math.min(1, Math.hypot(gx, gy) * 1.15);
                const lum = lumGrid[y * size + x];

                // Weight key features (glasses, winking eye, brows, lips, hair, coat)
                const score = edge * 1.45 + lum * 0.52;
                if (score * mask < 0.24 && rand() > 0.14) continue;
                if (score * mask < 0.14) continue;

                // Normalized target coords in [-0.5, 0.5]
                const tx = nx - 0.5;
                const ty = ny - 0.5;

                // Scattered stardust start offset
                const ang = rand() * Math.PI * 2;
                const rad = 0.45 + rand() * 0.95;
                const sxOff = tx + Math.cos(ang) * rad;
                const syOff = ty + Math.sin(ang) * rad - 0.15;

                const isFeature = edge > 0.34;
                const colIdx = isFeature ? (rand() < 0.55 ? 0 : 1) : (rand() < 0.52 ? 0 : (rand() < 0.72 ? 1 : 2));
                pts.push({
                  tx, ty,
                  sx: sxOff, sy: syOff,
                  s: isFeature ? (1.35 + rand() * 0.85) : (0.95 + rand() * 0.75),
                  c: palette[colIdx],
                  a: Math.min(0.92, (0.36 + score * 0.56) * mask),
                  glow: isFeature && rand() < 0.35,
                  tw: rand() * 6.28,
                  drift: rand() * 6.28
                });
              }
            }

            portraitParticles = pts;
            portraitReady = pts.length > 0;
          } catch (_) {
            if (!isFallback && CONFIG.portraitDataFallback) {
              initPointCloudPortrait(CONFIG.portraitDataFallback);
            } else {
              portraitReady = false;
              portraitParticles = [];
            }
          }
        };
        img.src = src;
      }

      function drawPointCloudPortrait(progress) {
        if (!portraitReady || portraitParticles.length === 0 || progress <= 0.01) return;

        const formE = easeOutCubic(Math.min(1, progress / 0.92));
        const fadeIn = Math.min(1, progress * 1.45);
        const isDesktop = W >= 768;

        // Placement: upper-left beside bouquet on desktop; centered above/behind on mobile
        const cx = isDesktop ? W * 0.23 : W * 0.5;
        const cy = isDesktop ? H * 0.39 : H * 0.25;
        const boxSize = isDesktop
          ? Math.min(W * 0.30, H * 0.48, 280)
          : Math.min(W * 0.54, H * 0.28, 195);

        const parX = pointer.x * 10 * formE;
        const parY = pointer.y * 8 * formE;

        ctx.save();
        ctx.translate(cx + parX, cy + parY);

        // Soft poetic constellation halo behind the portrait
        const halo = ctx.createRadialGradient(0, 0, boxSize * 0.08, 0, 0, boxSize * 0.65);
        halo.addColorStop(0, `rgba(255, 224, 182, ${0.14 * fadeIn})`);
        halo.addColorStop(0.55, `rgba(255, 194, 212, ${0.06 * fadeIn})`);
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, boxSize * 0.65, 0, Math.PI * 2);
        ctx.fill();

        const settle = Math.max(0, (formE - 0.65) / 0.35);
        const len = portraitParticles.length;
        for (let i = 0; i < len; i++) {
          const p = portraitParticles[i];
          const px = (p.sx + (p.tx - p.sx) * formE) * boxSize + Math.sin(globalTime * 1.4 + p.drift) * 1.5 * settle;
          const py = (p.sy + (p.ty - p.sy) * formE) * boxSize + Math.cos(globalTime * 1.2 + p.drift) * 1.5 * settle;
          const tw = 0.78 + 0.22 * Math.sin(globalTime * 2.8 + p.tw);

          ctx.globalAlpha = p.a * tw * fadeIn * 0.86;
          ctx.fillStyle = p.c;
          if (p.glow) {
            ctx.shadowColor = p.c;
            ctx.shadowBlur = 5;
            ctx.fillRect(px - p.s * 0.5, py - p.s * 0.5, p.s, p.s);
            ctx.shadowBlur = 0;
          } else {
            ctx.fillRect(px - p.s * 0.5, py - p.s * 0.5, p.s, p.s);
          }
        }

        ctx.restore();
      }

      // =========================================================================
      // 5. PARTICLES: SHOOTING STARS, STARDUST & SPARKLES
      // =========================================================================
      function spawnShootingStar() {
        const startX = Math.random() * W * 0.85 + W * 0.1;
        const startY = Math.random() * H * 0.26;
        const speed = 420 + Math.random() * 230;
        const angle = Math.PI * 0.72 + (Math.random() - 0.5) * 0.22;
        shootingStars.push({
          x: startX, y: startY,
          vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
          len: 95 + Math.random() * 85, life: 1, decay: 0.75 + Math.random() * 0.45
        });
      }

      function updateAndDrawShootingStars(dt, active = true) {
        if (active) {
          nextMeteorTimer -= dt;
          if (nextMeteorTimer <= 0) {
            spawnShootingStar();
            nextMeteorTimer = 1.6 + Math.random() * 2.1;
          }
        }
        for (let i = shootingStars.length - 1; i >= 0; i--) {
          const m = shootingStars[i];
          m.x += m.vx * dt;
          m.y += m.vy * dt;
          m.life -= m.decay * dt;
          if (m.life <= 0) { shootingStars.splice(i, 1); continue; }
          const mag = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / mag) * m.len;
          const tailY = m.y - (m.vy / mag) * m.len;

          ctx.save();
          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          grad.addColorStop(0, `rgba(255, 250, 232, ${m.life})`);
          grad.addColorStop(0.28, `rgba(165, 232, 255, ${m.life * 0.7})`);
          grad.addColorStop(1, 'rgba(165, 232, 255, 0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 2.4;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          ctx.fillStyle = `rgba(255, 255, 245, ${m.life})`;
          ctx.shadowColor = '#b8ebff';
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 2.3, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      function spawnStardust(x, y, count = 2, color = 'gold') {
        for (let i = 0; i < count; i++) {
          stardust.push({
            x: x + (Math.random() - 0.5) * 10,
            y: y + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 26,
            vy: (Math.random() - 0.5) * 22 - 6,
            r: Math.random() * 2.2 + 0.75,
            life: 1, decay: Math.random() * 0.8 + 0.65, color
          });
        }
      }

      function spawnGiftBurst() {
        const cx = giftHitbox.x;
        const cy = giftHitbox.y - 24;
        for (let i = 0; i < 88; i++) {
          const a = Math.random() * Math.PI * 2;
          const speed = Math.random() * 195 + 40;
          burstParticles.push({
            x: cx, y: cy,
            vx: Math.cos(a) * speed, vy: Math.sin(a) * speed - 85,
            r: Math.random() * 3.1 + 1, life: 1, decay: Math.random() * 0.55 + 0.45,
            kind: i % 5 === 0 ? 'snow' : (i % 3 === 0 ? 'pink' : 'gold')
          });
        }
      }

      function spawnFireworkBurst(x, y) {
        const colors = ['#ffe082', '#ffd166', '#f8fafc', '#e2e8f0', '#fff3c4'];
        const color = colors[Math.floor(Math.random() * colors.length)];
        const count = 60;
        for (let i = 0; i < count; i++) {
          const angle = (i / count) * Math.PI * 2 + Math.random() * 0.08;
          const speed = 58 + Math.random() * 122;
          fireworkParticles.push({
            x, y, previousX: x, previousY: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color,
            life: 1,
            decay: 0.42 + Math.random() * 0.32
          });
        }
      }

      function updateAndDrawFireworks(dt) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = fireworkParticles.length - 1; i >= 0; i--) {
          const particle = fireworkParticles[i];
          particle.previousX = particle.x;
          particle.previousY = particle.y;
          particle.x += particle.vx * dt;
          particle.y += particle.vy * dt;
          particle.vy += 52 * dt;
          particle.vx *= 1 - dt * 0.35;
          particle.life -= particle.decay * dt;
          if (particle.life <= 0) {
            fireworkParticles.splice(i, 1);
            continue;
          }

          ctx.globalAlpha = particle.life;
          ctx.strokeStyle = particle.color;
          ctx.shadowColor = particle.color;
          ctx.shadowBlur = 10;
          ctx.lineWidth = 2 * particle.life;
          ctx.beginPath();
          ctx.moveTo(particle.previousX, particle.previousY);
          ctx.lineTo(particle.x, particle.y);
          ctx.stroke();
        }
        ctx.restore();
      }

      function spawnLandingPuff(x, y) {
        for (let i = 0; i < 32; i++) {
          const a = Math.PI + (Math.random() - 0.5) * Math.PI * 1.1;
          const speed = Math.random() * 90 + 25;
          burstParticles.push({
            x: x + (Math.random() - 0.5) * 30, y: y + 18,
            vx: Math.cos(a) * speed, vy: Math.sin(a) * speed * 0.5 - 20,
            r: Math.random() * 2.6 + 1, life: 1, decay: Math.random() * 0.9 + 0.7,
            kind: i % 2 === 0 ? 'snow' : 'gold'
          });
        }
      }

      function updateAndDrawParticles(dt) {
        for (let i = stardust.length - 1; i >= 0; i--) {
          const p = stardust[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.life -= p.decay * dt;
          if (p.life <= 0) { stardust.splice(i, 1); continue; }
          ctx.fillStyle = p.color === 'pink' ? `rgba(255, 190, 215, ${p.life})` : `rgba(255, 226, 155, ${p.life})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
          ctx.fill();
        }
        for (let i = burstParticles.length - 1; i >= 0; i--) {
          const p = burstParticles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 118 * dt;
          p.life -= p.decay * dt;
          if (p.life <= 0) { burstParticles.splice(i, 1); continue; }
          ctx.fillStyle = p.kind === 'snow'
            ? `rgba(235, 248, 255, ${p.life})`
            : (p.kind === 'pink' ? `rgba(255, 185, 210, ${p.life})` : `rgba(255, 222, 138, ${p.life})`);
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // =========================================================================
      // 6. DRAWING HELPERS
      // =========================================================================
      function drawNightSky(parallaxY = 0) {
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, '#030714');
        grad.addColorStop(0.55, '#081330');
        grad.addColorStop(1, '#0e1d42');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, W, H);

        stars.forEach((s) => {
          const twinkle = 0.65 + 0.35 * Math.sin(globalTime * s.twinkleSpeed + s.phase);
          const px = s.x + pointer.x * s.depth * 14;
          const py = s.y + pointer.y * s.depth * 10 - parallaxY * s.depth;
          ctx.fillStyle = `rgba(232, 246, 255, ${s.alpha * twinkle})`;
          ctx.beginPath();
          ctx.arc(px, py, s.r, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.save();
        ctx.strokeStyle = 'rgba(140, 215, 255, 0.24)';
        ctx.lineWidth = 0.9;
        constellations.forEach((c) => {
          ctx.beginPath();
          c.forEach((p, i) => {
            const px = p.x + pointer.x * 8;
            const py = p.y + pointer.y * 6 - parallaxY * 0.3;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          });
          ctx.stroke();
          c.forEach((p) => {
            const px = p.x + pointer.x * 8;
            const py = p.y + pointer.y * 6 - parallaxY * 0.3;
            ctx.fillStyle = 'rgba(205, 238, 255, 0.72)';
            ctx.beginPath();
            ctx.arc(px, py, 2, 0, Math.PI * 2);
            ctx.fill();
          });
        });
        ctx.restore();
      }

      function drawAurora(intensity = 0.9, yOffset = 0) {
        if (intensity <= 0) return;
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        const bands = [
          { y: H * 0.26 + yOffset, color: [16, 224, 155], amp: 36, speed: 0.48, alpha: 0.24 * intensity },
          { y: H * 0.32 + yOffset, color: [34, 211, 238], amp: 44, speed: 0.36, alpha: 0.20 * intensity },
          { y: H * 0.20 + yOffset, color: [168, 85, 247], amp: 32, speed: 0.58, alpha: 0.16 * intensity },
          { y: H * 0.29 + yOffset, color: [236, 72, 153], amp: 24, speed: 0.42, alpha: 0.10 * intensity }
        ];
        bands.forEach((b, bIdx) => {
          ctx.beginPath();
          ctx.moveTo(0, b.y);
          for (let x = 0; x <= W; x += 24) {
            const wave = Math.sin(x * 0.0042 + globalTime * b.speed + bIdx * 1.1) * b.amp
              + Math.cos(x * 0.0085 - globalTime * 0.3) * (b.amp * 0.42);
            ctx.lineTo(x, b.y + wave);
          }
          ctx.lineTo(W, b.y + 210);
          ctx.lineTo(0, b.y + 210);
          ctx.closePath();
          const g = ctx.createLinearGradient(0, b.y - 36, 0, b.y + 185);
          g.addColorStop(0, `rgba(${b.color[0]}, ${b.color[1]}, ${b.color[2]}, 0)`);
          g.addColorStop(0.32, `rgba(${b.color[0]}, ${b.color[1]}, ${b.color[2]}, ${b.alpha})`);
          g.addColorStop(0.68, `rgba(${b.color[0]}, ${b.color[1]}, ${b.color[2]}, ${b.alpha * 0.35})`);
          g.addColorStop(1, `rgba(${b.color[0]}, ${b.color[1]}, ${b.color[2]}, 0)`);
          ctx.fillStyle = g;
          ctx.fill();
        });
        ctx.restore();
      }

      function drawMoon(x, y, r, glowStrength = 1) {
        ctx.save();
        const halo = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 3.2);
        halo.addColorStop(0, `rgba(255, 244, 214, ${0.44 * glowStrength})`);
        halo.addColorStop(0.45, `rgba(170, 215, 255, ${0.15 * glowStrength})`);
        halo.addColorStop(1, 'rgba(4, 9, 26, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(x, y, r * 3.2, 0, Math.PI * 2);
        ctx.fill();

        const disc = ctx.createRadialGradient(x - r * 0.2, y - r * 0.2, r * 0.1, x, y, r);
        disc.addColorStop(0, '#fffdf7');
        disc.addColorStop(0.75, '#f4ebd5');
        disc.addColorStop(1, '#dfd2b5');
        ctx.fillStyle = disc;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = 'rgba(175, 160, 130, 0.22)';
        [
          { dx: -0.32, dy: -0.18, cr: 0.22 }, { dx: 0.28, dy: 0.25, cr: 0.18 },
          { dx: 0.18, dy: -0.35, cr: 0.12 }, { dx: -0.15, dy: 0.38, cr: 0.14 }
        ].forEach((c) => {
          ctx.beginPath();
          ctx.arc(x + c.dx * r, y + c.dy * r, c.cr * r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      function drawClouds(dt, blowAway = false) {
        clouds.forEach((c) => {
          if (blowAway) {
            c.vx += c.dir * 260 * dt;
            c.vy += (Math.random() - 0.5) * 40 * dt;
            c.x += c.vx * dt;
            c.y += c.vy * dt;
            c.alpha = Math.max(0, c.alpha - dt * 0.45);
          } else {
            c.x = c.baseX + Math.sin(globalTime * 0.35 + c.driftPhase) * 14 + pointer.x * 16;
            c.y = c.baseY + Math.cos(globalTime * 0.28 + c.driftPhase) * 6 + pointer.y * 10;
          }
          if (c.alpha <= 0.01) return;
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.strokeStyle = `rgba(175, 224, 255, ${0.34 * c.alpha})`;
          ctx.lineWidth = 1;
          c.edges.forEach(([i, j]) => {
            ctx.beginPath();
            ctx.moveTo(c.pts[i].x, c.pts[i].y);
            ctx.lineTo(c.pts[j].x, c.pts[j].y);
            ctx.stroke();
          });
          c.pts.forEach((p) => {
            ctx.fillStyle = `rgba(235, 248, 255, ${0.88 * c.alpha})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.9, 0, Math.PI * 2);
            ctx.fill();
          });
          ctx.restore();
        });
      }

      function drawSnow(dt, mult = 1) {
        snow.forEach((s) => {
          s.y += s.speedY * mult * dt;
          s.x += (s.speedX + Math.sin(globalTime + s.sway) * 14) * dt;
          if (s.y > H + 10) { s.y = -10; s.x = Math.random() * W; }
          if (s.x > W + 10) s.x = -10;
          if (s.x < -10) s.x = W + 10;
          ctx.fillStyle = `rgba(240, 248, 255, ${s.alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      function drawSanta(x, y, scale, facingRight = true, rudolphBlink = false, silhouette = false, speechText = '') {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(facingRight ? scale : -scale, scale);

        ctx.strokeStyle = silhouette ? 'rgba(255, 224, 160, 0.55)' : '#f4c868';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-16, -6);
        ctx.quadraticCurveTo(38, -1, 128, -9);
        ctx.stroke();

        [38, 80, 122].forEach((rx, idx) => {
          const bounce = Math.sin(globalTime * 7.5 + idx * 1.1) * 4.2;
          ctx.save();
          ctx.translate(rx, -6 + bounce);
          const bodyCol = silhouette ? '#071128' : (idx === 1 ? '#8c5b36' : '#a06a42');
          const darkCol = silhouette ? '#071128' : '#56331c';
          const legSwing = Math.sin(globalTime * 10 + idx * 1.3) * 5;

          ctx.strokeStyle = darkCol;
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-8, 4); ctx.lineTo(-14 - legSwing, 15);
          ctx.moveTo(6, 4);  ctx.lineTo(12 + legSwing, 15);
          ctx.stroke();

          ctx.fillStyle = bodyCol;
          ctx.beginPath();
          ctx.ellipse(0, 0, 13, 6.8, -0.08, 0, Math.PI * 2);
          ctx.fill();

          if (silhouette) {
            ctx.strokeStyle = 'rgba(255, 232, 180, 0.38)';
            ctx.lineWidth = 1;
            ctx.stroke();
          } else {
            ctx.strokeStyle = '#c83232';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(-2, -6); ctx.lineTo(3, 6);
            ctx.stroke();
          }

          ctx.strokeStyle = bodyCol;
          ctx.lineWidth = 5.2;
          ctx.beginPath();
          ctx.moveTo(8, -2); ctx.lineTo(15, -11);
          ctx.stroke();

          ctx.fillStyle = bodyCol;
          ctx.beginPath();
          ctx.ellipse(19, -11, 6.5, 4.2, -0.15, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = darkCol;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(15, -14); ctx.lineTo(17, -23);
          ctx.moveTo(16, -18); ctx.lineTo(22, -21);
          ctx.moveTo(16, -19); ctx.lineTo(11, -22);
          ctx.stroke();

          if (idx === 2) {
            const blinkOn = rudolphBlink ? Math.sin(globalTime * 15) > -0.2 : Math.sin(globalTime * 5) > 0;
            ctx.save();
            ctx.shadowColor = '#ff2a2a';
            ctx.shadowBlur = blinkOn ? 20 : 8;
            ctx.fillStyle = blinkOn ? '#ff3b3b' : '#ff8c8c';
            ctx.beginPath();
            ctx.arc(25, -11, blinkOn ? 3.8 : 2.6, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.restore();
        });

        ctx.save();
        ctx.translate(-42, 0);
        ctx.strokeStyle = silhouette ? 'rgba(255, 224, 160, 0.5)' : '#f2c15a';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-28, 15); ctx.lineTo(20, 15);
        ctx.quadraticCurveTo(32, 15, 30, 3);
        ctx.quadraticCurveTo(28, -2, 24, 1);
        ctx.stroke();

        ctx.fillStyle = silhouette ? '#071128' : '#8b4513';
        ctx.beginPath();
        ctx.arc(-14, -10, 11, 0, Math.PI * 2);
        ctx.fill();
        if (!silhouette) {
          ctx.fillStyle = '#e04f4f'; ctx.fillRect(-19, -22, 8, 8);
          ctx.fillStyle = '#2e8b57'; ctx.fillRect(-11, -24, 8, 10);
        }

        ctx.fillStyle = silhouette ? '#071128' : '#c92a2a';
        ctx.beginPath();
        ctx.ellipse(2, -6, 9, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        if (!silhouette) {
          ctx.fillStyle = '#1e1e1e'; ctx.fillRect(-6, -5, 16, 3);
          ctx.fillStyle = '#ffd966'; ctx.fillRect(1, -6, 4, 5);
        }

        ctx.fillStyle = silhouette ? '#071128' : '#ffd5b8';
        ctx.beginPath();
        ctx.arc(3, -17, 5.5, 0, Math.PI * 2);
        ctx.fill();
        if (!silhouette) {
          ctx.fillStyle = '#fff9f2';
          ctx.beginPath();
          ctx.arc(5, -13, 4.5, 0, Math.PI);
          ctx.fill();
        }

        ctx.fillStyle = silhouette ? '#071128' : '#c92a2a';
        ctx.beginPath();
        ctx.moveTo(-3, -20); ctx.lineTo(-11, -26); ctx.lineTo(8, -20);
        ctx.closePath();
        ctx.fill();
        if (!silhouette) {
          ctx.fillStyle = '#fff';
          ctx.fillRect(-3.5, -21.5, 12, 3);
          ctx.beginPath(); ctx.arc(-11, -26, 2.5, 0, Math.PI * 2); ctx.fill();
        }

        ctx.fillStyle = silhouette ? '#071128' : '#8a1c1c';
        ctx.strokeStyle = silhouette ? 'rgba(255, 224, 160, 0.55)' : '#f2c15a';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-24, 7); ctx.lineTo(20, 7); ctx.lineTo(24, -6);
        ctx.quadraticCurveTo(0, -3, -12, -8);
        ctx.quadraticCurveTo(-26, -14, -28, -1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        ctx.restore();

        if (speechText) {
          ctx.save();
          const bx = x + (facingRight ? -24 : 24) * scale;
          const by = y - 58 * scale + Math.sin(globalTime * 2.5) * 4;
          ctx.font = `italic 600 ${Math.max(12, Math.round(17 * Math.max(0.76, scale)))}px "Cormorant Garamond", Georgia, serif`;
          const tw = ctx.measureText(speechText).width;
          const bw = tw + 30;
          const bh = 34;

          ctx.fillStyle = 'rgba(255, 250, 240, 0.94)';
          ctx.shadowColor = 'rgba(255, 215, 130, 0.65)';
          ctx.shadowBlur = 18;
          ctx.beginPath();
          ctx.roundRect(bx - bw / 2, by - bh / 2, bw, bh, 17);
          ctx.fill();

          ctx.shadowBlur = 0;
          ctx.fillStyle = '#7a1c1c';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(speechText, bx, by + 1);
          ctx.restore();
        }
      }

      function drawDecoratedTree(x, y, h, w) {
        ctx.save();
        ctx.fillStyle = '#4e2e1a';
        ctx.fillRect(x - w * 0.12, y - 10, w * 0.24, 12);

        for (let i = 0; i < 3; i++) {
          const tw = w * (1 - i * 0.22);
          const ty = y - 8 - i * (h * 0.27);
          const th = h * 0.44;
          ctx.fillStyle = i % 2 === 0 ? '#1b4d3e' : '#215e4a';
          ctx.beginPath();
          ctx.moveTo(x, ty - th);
          ctx.lineTo(x - tw / 2, ty);
          ctx.lineTo(x + tw / 2, ty);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = 'rgba(220, 245, 255, 0.68)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(x - tw * 0.46, ty - 2);
          ctx.quadraticCurveTo(x, ty + 3, x + tw * 0.46, ty - 2);
          ctx.stroke();
        }

        const colors = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff80ab'];
        for (let j = 0; j < 9; j++) {
          const ratio = (j + 1) / 10;
          const ly = y - 12 - ratio * (h * 0.72);
          const lx = x + Math.sin(j * 2.4) * (1 - ratio * 0.72) * w * 0.42;
          const pulse = 0.65 + 0.35 * Math.sin(globalTime * 3.5 + j);
          ctx.fillStyle = colors[j % colors.length];
          ctx.shadowColor = colors[j % colors.length];
          ctx.shadowBlur = 8 * pulse;
          ctx.beginPath();
          ctx.arc(lx, ly, 2.2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.shadowColor = '#ffe082';
        ctx.shadowBlur = 14;
        ctx.fillStyle = '#ffe57f';
        ctx.beginPath();
        ctx.arc(x, y - h * 0.96, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      function drawSnowman(x, y, s, scarfCol) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(s, s);
        ctx.fillStyle = '#f2f7fc';
        ctx.beginPath();
        ctx.arc(0, -10, 12, 0, Math.PI * 2);
        ctx.arc(0, -25, 8.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1f2937';
        ctx.beginPath(); ctx.arc(0, -12, 1.4, 0, Math.PI * 2); ctx.arc(0, -7, 1.4, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(-3, -27, 1.2, 0, Math.PI * 2); ctx.arc(3, -27, 1.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#ff7b29';
        ctx.beginPath(); ctx.moveTo(0, -25); ctx.lineTo(8, -24); ctx.lineTo(0, -22.5); ctx.closePath(); ctx.fill();
        ctx.fillStyle = scarfCol; ctx.fillRect(-7.5, -19, 15, 3.8); ctx.fillRect(3, -17, 3.5, 9);
        ctx.fillStyle = '#1a1a24'; ctx.fillRect(-9, -33, 18, 2.6); ctx.fillRect(-5.5, -42, 11, 9);
        ctx.restore();
      }

      function drawCandyCane(x, y, dir, s) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(dir * s, s);
        ctx.lineCap = 'round';
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 4.8;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -18); ctx.arc(5, -18, 5, Math.PI, 0, false); ctx.stroke();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = '#dc2626';
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -18); ctx.arc(5, -18, 5, Math.PI, 0, false); ctx.stroke();
        ctx.restore();
      }

      function drawVillage(yOffset = 0) {
        ctx.save();
        ctx.translate(0, yOffset);

        ctx.beginPath();
        ctx.moveTo(0, H * 0.79);
        ctx.quadraticCurveTo(W * 0.25, H * 0.72, W * 0.5, H * 0.78);
        ctx.quadraticCurveTo(W * 0.78, H * 0.83, W, H * 0.75);
        ctx.lineTo(W, H + 60);
        ctx.lineTo(0, H + 60);
        ctx.closePath();
        const hillGrad = ctx.createLinearGradient(0, H * 0.72, 0, H);
        hillGrad.addColorStop(0, '#162c54');
        hillGrad.addColorStop(1, '#070f24');
        ctx.fillStyle = hillGrad;
        ctx.fill();

        ctx.strokeStyle = 'rgba(190, 228, 255, 0.42)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(0, H * 0.79);
        ctx.quadraticCurveTo(W * 0.25, H * 0.72, W * 0.5, H * 0.78);
        ctx.quadraticCurveTo(W * 0.78, H * 0.83, W, H * 0.75);
        ctx.stroke();

        lampPosts.forEach((lp) => {
          ctx.strokeStyle = '#1f2937';
          ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(lp.x, lp.y); ctx.lineTo(lp.x, lp.y - 34); ctx.stroke();
          const lg = ctx.createRadialGradient(lp.x, lp.y - 36, 2, lp.x, lp.y - 36, 28);
          lg.addColorStop(0, 'rgba(255, 225, 145, 0.95)');
          lg.addColorStop(1, 'rgba(255, 190, 90, 0)');
          ctx.fillStyle = lg;
          ctx.beginPath(); ctx.arc(lp.x, lp.y - 36, 28, 0, Math.PI * 2); ctx.fill();
        });

        decoratedTrees.forEach((t) => drawDecoratedTree(t.x, t.y, t.h, t.w));

        villageCabins.forEach((c) => {
          ctx.save();
          const left = c.x - c.w / 2;
          const top = c.y - c.h;
          const glow = ctx.createRadialGradient(c.x, c.y - c.h * 0.35, 10, c.x, c.y - c.h * 0.35, c.w * 1.2);
          glow.addColorStop(0, 'rgba(255, 184, 77, 0.38)');
          glow.addColorStop(1, 'rgba(255, 184, 77, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(c.x, c.y - c.h * 0.35, c.w * 1.2, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = c.wall;
          ctx.strokeStyle = c.trim;
          ctx.lineWidth = 1.1;
          ctx.fillRect(left, top, c.w, c.h);
          ctx.strokeRect(left, top, c.w, c.h);

          const chX = left + c.w * 0.72;
          const chY = top - c.h * 0.54;
          ctx.fillStyle = '#5c3c31';
          ctx.fillRect(chX, chY, c.w * 0.14, c.h * 0.42);
          for (let s = 0; s < 4; s++) {
            const off = (globalTime * 20 + s * 13) % 48;
            ctx.fillStyle = `rgba(225, 240, 255, ${0.42 * (1 - off / 48)})`;
            ctx.beginPath();
            ctx.arc(chX + c.w * 0.07 + Math.sin(globalTime * 2.2 + s) * 7, chY - 6 - off, 2.5 + off * 0.09, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.moveTo(left - 12, top + 3);
          ctx.lineTo(c.x, top - c.h * 0.58);
          ctx.lineTo(left + c.w + 12, top + 3);
          ctx.closePath();
          ctx.fillStyle = c.roof;
          ctx.fill();
          ctx.strokeStyle = '#eef7ff';
          ctx.lineWidth = 4.2;
          ctx.beginPath();
          ctx.moveTo(left - 12, top + 3);
          ctx.lineTo(c.x, top - c.h * 0.58);
          ctx.lineTo(left + c.w + 12, top + 3);
          ctx.stroke();

          const lightCols = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae'];
          for (let l = 0; l < 7; l++) {
            const lx = left - 6 + ((c.w + 12) / 6) * l;
            ctx.fillStyle = lightCols[(l + Math.floor(globalTime * 2)) % lightCols.length];
            ctx.beginPath(); ctx.arc(lx, top + 7 + (l % 2 === 0 ? 0 : 2), 2, 0, Math.PI * 2); ctx.fill();
          }

          ctx.fillStyle = '#ffcb6b';
          ctx.shadowColor = '#ffaa33';
          ctx.shadowBlur = 12;
          ctx.fillRect(left + c.w * 0.14, top + c.h * 0.36, c.w * 0.22, c.h * 0.32);
          ctx.fillRect(left + c.w * 0.64, top + c.h * 0.36, c.w * 0.22, c.h * 0.32);
          ctx.shadowBlur = 0;

          const dw = c.w * 0.2;
          const dh = c.h * 0.42;
          ctx.fillStyle = '#3b2114';
          ctx.fillRect(c.x - dw / 2, c.y - dh, dw, dh);
          ctx.strokeStyle = '#2e8b57';
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.arc(c.x, c.y - dh * 0.62, 4.5, 0, Math.PI * 2); ctx.stroke();
          ctx.restore();
        });

        snowmen.forEach((sm) => drawSnowman(sm.x, sm.y, sm.s, sm.scarf));
        candyCanes.forEach((cc) => drawCandyCane(cc.x, cc.y, cc.dir, cc.s));
        ctx.restore();
      }

      function drawCabinInterior(alpha = 1) {
        ctx.save();
        ctx.globalAlpha = alpha;

        const bg = ctx.createRadialGradient(W * 0.62, H * 0.52, 40, W * 0.5, H * 0.5, Math.max(W, H) * 0.85);
        bg.addColorStop(0, '#522c18');
        bg.addColorStop(0.52, '#2d180f');
        bg.addColorStop(1, '#1a0e09');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        ctx.strokeStyle = 'rgba(255, 200, 140, 0.06)';
        ctx.lineWidth = 1;
        for (let y = 40; y < H * 0.72; y += 52) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }

        // Fairy lights across top wall
        ctx.strokeStyle = 'rgba(255, 220, 170, 0.28)';
        ctx.beginPath();
        ctx.moveTo(0, H * 0.09);
        ctx.quadraticCurveTo(W * 0.25, H * 0.18, W * 0.5, H * 0.10);
        ctx.quadraticCurveTo(W * 0.75, H * 0.18, W, H * 0.08);
        ctx.stroke();
        for (let i = 1; i < 14; i++) {
          const t = i / 14;
          const fx = W * t;
          const fy = H * 0.09 + Math.sin(t * Math.PI * 2) * 24 + 16;
          ctx.fillStyle = `rgba(255, 224, 150, ${0.6 + 0.4 * Math.sin(globalTime * 2.8 + i)})`;
          ctx.shadowColor = '#ffcb6b'; ctx.shadowBlur = 12;
          ctx.beginPath(); ctx.arc(fx, fy, 3.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.shadowBlur = 0;

        const floorY = H * 0.72;
        const floorGrad = ctx.createLinearGradient(0, floorY, 0, H);
        floorGrad.addColorStop(0, '#361d11');
        floorGrad.addColorStop(1, '#1d0f08');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, floorY, W, H - floorY);

        const rugX = (giftOpened && W >= 768) ? W * 0.30 : W * 0.5;
        ctx.fillStyle = 'rgba(135, 52, 36, 0.72)';
        ctx.strokeStyle = 'rgba(240, 200, 130, 0.5)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(rugX, floorY + 72, Math.min(W * 0.54, 440) * 0.5, 44, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Frosty Window
        const winW = Math.min(W * 0.21, 190);
        const winH = Math.min(H * 0.33, 225);
        const winX = W * 0.05;
        const winY = H * 0.19;
        ctx.fillStyle = '#07122b';
        ctx.fillRect(winX, winY, winW, winH);
        ctx.fillStyle = 'rgba(235, 248, 255, 0.75)';
        for (let i = 0; i < 16; i++) {
          ctx.beginPath();
          ctx.arc(winX + ((i * 37) % winW), winY + ((i * 29 + globalTime * 18) % winH), 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.strokeStyle = '#4e2c1a'; ctx.lineWidth = 8;
        ctx.strokeRect(winX, winY, winW, winH);
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(winX + winW / 2, winY); ctx.lineTo(winX + winW / 2, winY + winH);
        ctx.moveTo(winX, winY + winH / 2); ctx.lineTo(winX + winW, winY + winH / 2);
        ctx.stroke();

        // Indoor Christmas Tree
        const treeX = (giftOpened && W >= 768) ? W * 0.12 : W * 0.24;
        drawDecoratedTree(treeX, floorY + 18, Math.min(H * 0.44, 285), Math.min(W * 0.19, 160));

        // Fireplace & Stockings
        const fpW = Math.min(W * 0.30, 260);
        const fpH = Math.min(H * 0.40, 285);
        const fpX = (giftOpened && W >= 768) ? W * 0.76 : W * 0.68;
        const fpY = floorY - fpH + 14;
        ctx.fillStyle = '#3c312b';
        ctx.fillRect(fpX - fpW / 2, fpY, fpW, fpH);
        ctx.fillStyle = '#5a3520';
        ctx.fillRect(fpX - fpW * 0.58, fpY - 12, fpW * 1.16, 18);

        ctx.strokeStyle = '#1f5e3e'; ctx.lineWidth = 9; ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(fpX - fpW * 0.52, fpY - 8);
        ctx.quadraticCurveTo(fpX, fpY + 12, fpX + fpW * 0.52, fpY - 8);
        ctx.stroke();

        const stockCols = ['#c92a2a', '#2b8a3e', '#d97706'];
        [-0.32, 0, 0.32].forEach((offset, idx) => {
          ctx.save();
          ctx.translate(fpX + fpW * offset, fpY + 4);
          ctx.rotate(Math.sin(globalTime * 1.5 + idx) * 0.04);
          ctx.fillStyle = stockCols[idx];
          ctx.beginPath();
          ctx.roundRect(-8, 4, 16, 28, 6);
          ctx.roundRect(-8, 22, 24, 12, 6);
          ctx.fill();
          ctx.fillStyle = '#fff5ea';
          ctx.fillRect(-10, 0, 20, 7);
          ctx.restore();
        });

        const hearthW = fpW * 0.62;
        const hearthH = fpH * 0.52;
        ctx.fillStyle = '#150c08';
        ctx.beginPath();
        ctx.roundRect(fpX - hearthW / 2, fpY + fpH - hearthH, hearthW, hearthH, [24, 24, 0, 0]);
        ctx.fill();

        const flicker = 0.92 + Math.sin(globalTime * 11) * 0.08;
        const fireGlow = ctx.createRadialGradient(fpX, fpY + fpH - 35, 10, fpX, fpY + fpH - 35, 240 * flicker);
        fireGlow.addColorStop(0, 'rgba(255, 165, 65, 0.58)');
        fireGlow.addColorStop(0.5, 'rgba(255, 110, 35, 0.2)');
        fireGlow.addColorStop(1, 'rgba(255, 110, 35, 0)');
        ctx.fillStyle = fireGlow;
        ctx.beginPath();
        ctx.arc(fpX, fpY + fpH - 35, 240 * flicker, 0, Math.PI * 2);
        ctx.fill();

        ['#ff5722', '#ff9800', '#ffe082'].forEach((col, i) => {
          const fh = (56 - i * 12) * flicker;
          const fw = 30 - i * 6;
          const sway = Math.sin(globalTime * (7 + i * 2) + i) * 5;
          ctx.fillStyle = col;
          ctx.beginPath();
          ctx.moveTo(fpX - fw, fpY + fpH - 12);
          ctx.quadraticCurveTo(fpX - fw * 0.5 + sway, fpY + fpH - 12 - fh * 0.6, fpX + sway, fpY + fpH - 12 - fh);
          ctx.quadraticCurveTo(fpX + fw * 0.5 + sway, fpY + fpH - 12 - fh * 0.6, fpX + fw, fpY + fpH - 12);
          ctx.closePath();
          ctx.fill();
        });

        // Rising warm fireplace embers
        for (let i = 0; i < 9; i++) {
          const phase = (globalTime * (0.42 + (i % 3) * 0.14) + i * 0.37) % 1;
          const ex = fpX + Math.sin(globalTime * 2.4 + i * 1.9) * (hearthW * 0.24);
          const ey = (fpY + fpH - 22) - phase * (hearthH * 0.85);
          const eAlpha = Math.sin(phase * Math.PI) * 0.85;
          ctx.fillStyle = i % 2 === 0 ? `rgba(255, 168, 60, ${eAlpha})` : `rgba(255, 224, 130, ${eAlpha})`;
          ctx.beginPath();
          ctx.arc(ex, ey, 1.4 + (1 - phase) * 1.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Two Nutcracker soldiers guarding both sides of the fireplace
        drawNutcracker(fpX - fpW * 0.56, floorY + 12, 0.9, 0);
        drawNutcracker(fpX + fpW * 0.56, floorY + 12, 0.9, Math.PI);

        // Little toy train gliding along the front floor under the tree
        drawToyTrain(floorY + 26, treeX);

        ctx.restore();
      }

      function drawNutcracker(x, y, scale = 1, phaseOffset = 0) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);

        const march = Math.sin(globalTime * 3.2 + phaseOffset);
        const headBob = Math.sin(globalTime * 3.2 + phaseOffset) * 1.6;
        const armSwing = march * 0.16;

        // Shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.beginPath();
        ctx.ellipse(0, 2, 14, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Boots & legs
        ctx.fillStyle = '#1b1b22';
        ctx.fillRect(-7, -14, 5, 14);
        ctx.fillRect(2, -14, 5, 14);
        ctx.fillStyle = '#f1f5f9';
        ctx.fillRect(-7, -22, 5, 8);
        ctx.fillRect(2, -22, 5, 8);

        // Red coat
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath();
        ctx.roundRect(-10, -44, 20, 23, 3);
        ctx.fill();
        // Gold belt & buttons
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-10, -29, 20, 3);
        ctx.fillRect(-1.5, -41, 3, 10);

        // Swinging arms
        [-1, 1].forEach((dir) => {
          ctx.save();
          ctx.translate(dir * 11, -41);
          ctx.rotate(dir * armSwing);
          ctx.fillStyle = '#b91c1c';
          ctx.fillRect(-2.5, 0, 5, 15);
          ctx.fillStyle = '#fde68a';
          ctx.beginPath(); ctx.arc(0, 16, 2.6, 0, Math.PI * 2); ctx.fill();
          ctx.restore();
        });

        // Head & Shako hat
        ctx.save();
        ctx.translate(0, headBob);
        ctx.fillStyle = '#fcd5b5';
        ctx.beginPath();
        ctx.roundRect(-7, -56, 14, 12, 3);
        ctx.fill();
        // White beard
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(-6, -47);
        ctx.lineTo(6, -47);
        ctx.lineTo(0, -39);
        ctx.closePath();
        ctx.fill();
        // Eyes
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(-2.6, -51.5, 1.1, 0, Math.PI * 2);
        ctx.arc(2.6, -51.5, 1.1, 0, Math.PI * 2);
        ctx.fill();
        // Tall black shako hat with gold band
        ctx.fillStyle = '#111827';
        ctx.fillRect(-8, -70, 16, 15);
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-8, -58, 16, 2.5);
        ctx.beginPath(); ctx.arc(0, -71, 2.5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();

        ctx.restore();
      }

      function drawToyTrain(trackY, centerX) {
        const span = Math.min(W * 0.24, 175);
        const raw = (globalTime * 0.22) % 2;
        const dir = raw < 1 ? 1 : -1;
        const progress = raw < 1 ? raw : 2 - raw;
        const eased = easeInOutCubic(progress);
        const tx = centerX - span * 0.5 + span * eased;

        ctx.save();
        ctx.translate(tx, trackY);

        // Subtle wooden track rail
        ctx.strokeStyle = 'rgba(212, 165, 116, 0.35)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(centerX - tx - span * 0.58, 6);
        ctx.lineTo(centerX - tx + span * 0.58, 6);
        ctx.stroke();

        ctx.scale(dir, 1);

        // Puffing chimney smoke / tiny stars
        for (let i = 0; i < 4; i++) {
          const sp = (globalTime * 1.6 + i * 0.25) % 1;
          const sx = 12 - sp * 22;
          const sy = -22 - sp * 20;
          ctx.fillStyle = `rgba(255, 248, 232, ${(1 - sp) * 0.65})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 2 + sp * 3.5, 0, Math.PI * 2);
          ctx.fill();
        }

        // Trailing gift carriage
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.roundRect(-36, -13, 22, 13, 2);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-36, -7, 22, 2);
        // Coupling
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-10, -4); ctx.stroke();

        // Locomotive body
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.roundRect(-10, -16, 26, 16, 3);
        ctx.fill();
        // Cab
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(-10, -23, 11, 10);
        // Chimney
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(10, -22, 4.5, 7);
        // Warm headlight beam
        ctx.fillStyle = 'rgba(255, 228, 132, 0.32)';
        ctx.beginPath();
        ctx.moveTo(16, -9);
        ctx.lineTo(36, -15);
        ctx.lineTo(36, -2);
        ctx.closePath();
        ctx.fill();

        // Wheels
        [-30, -20, -4, 10].forEach((wx) => {
          ctx.fillStyle = '#1e293b';
          ctx.beginPath(); ctx.arc(wx, 2, 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath(); ctx.arc(wx, 2, 1.5, 0, Math.PI * 2); ctx.fill();
        });

        ctx.restore();
      }

      function drawGiftBox(x, y, openAmount = 0, pulse = true) {
        ctx.save();
        ctx.translate(x, y);
        const s = 1 + (pulse && openAmount === 0 ? Math.sin(globalTime * 3.8) * 0.035 : 0);
        ctx.scale(s, s);

        const aura = ctx.createRadialGradient(0, -10, 12, 0, -10, 100);
        aura.addColorStop(0, 'rgba(255, 200, 110, 0.58)');
        aura.addColorStop(1, 'rgba(255, 184, 77, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath(); ctx.arc(0, -10, 100, 0, Math.PI * 2); ctx.fill();

        const bw = 98, bh = 74;
        const boxGrad = ctx.createLinearGradient(-bw / 2, -bh, bw / 2, 0);
        boxGrad.addColorStop(0, '#c23b3b'); boxGrad.addColorStop(1, '#8b2020');
        ctx.fillStyle = boxGrad;
        ctx.strokeStyle = 'rgba(255, 224, 160, 0.8)';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(-bw / 2, -bh, bw, bh, 8); ctx.fill(); ctx.stroke();

        ctx.fillStyle = '#f3c66b'; ctx.fillRect(-10, -bh, 20, bh);

        ctx.save();
        ctx.translate(-bw / 2, -bh);
        ctx.rotate(-openAmount * 1.45);
        ctx.translate(bw / 2, -openAmount * 36);
        ctx.fillStyle = '#d64545';
        ctx.strokeStyle = 'rgba(255, 224, 160, 0.85)';
        ctx.beginPath(); ctx.roundRect(-bw / 2 - 5, -18, bw + 10, 22, 6); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f3c66b'; ctx.fillRect(-11, -18, 22, 22);
        ctx.strokeStyle = '#ffd985'; ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.ellipse(-16, -24, 14, 8, -0.35, 0, Math.PI * 2);
        ctx.ellipse(16, -24, 14, 8, 0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
        ctx.restore();
      }

      function drawTeddyBear(x, y, progress) {
        if (progress <= 0.05) return;
        const ease = easeOutCubic(progress);
        // Sit comfortably on the rug in open space beside the gift box
        const restOffsetX = W >= 768 ? -145 : -118;
        const hopY = Math.sin(ease * Math.PI) * 58;
        const bx = x + restOffsetX * ease;
        const by = y - 22 - hopY;

        ctx.save();
        ctx.translate(bx, by);
        ctx.scale(ease * 0.94, ease * 0.94);
        ctx.rotate(Math.sin(globalTime * 2) * 0.035);

        // Soft warm contact shadow on the rug
        ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
        ctx.beginPath();
        ctx.ellipse(0, 42, 30, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        const fur = '#c89262', furLight = '#e8c49e';
        // Cute sitting legs facing forward
        ctx.fillStyle = fur;
        ctx.beginPath();
        ctx.ellipse(-18, 34, 13, 10, 0.25, 0, Math.PI * 2);
        ctx.ellipse(18, 34, 13, 10, -0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = furLight;
        ctx.beginPath();
        ctx.ellipse(-19, 34, 7, 5, 0.25, 0, Math.PI * 2);
        ctx.ellipse(19, 34, 7, 5, -0.25, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = fur;
        ctx.beginPath(); ctx.arc(-21, -25, 11, 0, Math.PI * 2); ctx.arc(21, -25, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furLight;
        ctx.beginPath(); ctx.arc(-21, -25, 6, 0, Math.PI * 2); ctx.arc(21, -25, 6, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = fur;
        ctx.beginPath(); ctx.ellipse(0, 24, 25, 23, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furLight;
        ctx.beginPath(); ctx.ellipse(0, 26, 14, 14, 0, 0, Math.PI * 2); ctx.fill();

        ctx.fillStyle = fur;
        ctx.beginPath(); ctx.arc(0, -6, 26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furLight;
        ctx.beginPath(); ctx.ellipse(0, 2, 12, 9, 0, 0, Math.PI * 2); ctx.fill();

        // Rosy cheeks
        ctx.fillStyle = 'rgba(255, 130, 150, 0.45)';
        ctx.beginPath();
        ctx.ellipse(-13.5, 1, 4.8, 3.2, 0, 0, Math.PI * 2);
        ctx.ellipse(13.5, 1, 4.8, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Glossy black eyes with tiny white highlights
        [-8.5, 8.5].forEach((ex) => {
          ctx.fillStyle = '#140c08';
          ctx.beginPath();
          ctx.arc(ex, -10, 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(ex - 1.1, -11.2, 1.15, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = '#24160e';
        ctx.beginPath(); ctx.ellipse(0, -1, 4.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3b2417'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(0, 3, 4.5, 0.2, Math.PI - 0.2); ctx.stroke();

        // Cute red bow tie
        ctx.fillStyle = '#d64545';
        ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(-10, 9); ctx.lineTo(-10, 19); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(10, 9); ctx.lineTo(10, 19); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ff6b6b';
        ctx.beginPath(); ctx.arc(0, 14, 3, 0, Math.PI * 2); ctx.fill();

        // Waving arms
        ctx.fillStyle = fur;
        ctx.beginPath();
        ctx.ellipse(-26, 20, 9, 13, 0.45, 0, Math.PI * 2);
        ctx.ellipse(26, 20, 9, 13, -0.45, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Luminous 5-Flower Mathematical Point-and-Lines Bouquet (Symmetrical Rose Curves + Phyllotaxis)
      let bouquetImpulse = 0;

      function updateAndDrawBouquetPollen(dt, originX, originY, scale, progress) {
        if (progress < 0.25) return;
        if (bouquetPollen.length < 32 && Math.random() < dt * 16) {
          const spread = 170 * scale;
          bouquetPollen.push({
            x: originX + (Math.random() - 0.5) * spread * 1.6,
            y: originY - (40 + Math.random() * 210) * scale,
            vx: (Math.random() - 0.5) * 18,
            vy: -12 - Math.random() * 22,
            size: 1.1 + Math.random() * 1.8,
            life: 1,
            decay: 0.35 + Math.random() * 0.35,
            color: Math.random() < 0.6 ? '#ffe6a3' : '#ffd1e3'
          });
        }
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = bouquetPollen.length - 1; i >= 0; i--) {
          const p = bouquetPollen[i];
          p.x += (p.vx + Math.sin(globalTime * 2 + i) * 6) * dt;
          p.y += p.vy * dt;
          p.life -= p.decay * dt;
          if (p.life <= 0) {
            bouquetPollen.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = Math.sin(p.life * Math.PI) * 0.78;
          ctx.fillStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      function drawPointCloudLayer(pts, progress, offsetX, offsetY, scaleFactor, twinkleSpeed = 3.2) {
        if (!pts || progress <= 0.01) return;
        const count = Math.floor(pts.length * Math.min(1, progress));
        for (let i = 0; i < count; i++) {
          const pt = pts[i];
          const tw = pt.tw ? (0.82 + 0.18 * Math.sin(globalTime * twinkleSpeed + pt.tw)) : 1;
          ctx.globalAlpha = pt.a * tw * Math.min(1, progress * 1.35);
          ctx.fillStyle = pt.c;
          const sz = pt.s * scaleFactor;
          ctx.fillRect(pt.x * scaleFactor + offsetX - sz * 0.5, pt.y * scaleFactor + offsetY - sz * 0.5, sz, sz);
        }
      }

      function drawFiveFlowerBouquet(x, y, progress, scaleMult = 1) {
        if (progress <= 0.01 || !bouquetCloud) return;

        const breath = 1 + Math.sin(globalTime * 1.5) * 0.014;
        const sway = Math.sin(globalTime * 1.25) * 0.032 + pointer.x * 0.065 + Math.sin(globalTime * 5.5) * bouquetImpulse;
        const pxTilt = pointer.x * 10;
        const pyTilt = pointer.y * 8;

        // Progressive emergence timings
        const stemP = easeOutCubic(Math.min(1, progress / 0.42));
        const backP = easeOutCubic(Math.max(0, Math.min(1, (progress - 0.16) / 0.52)));
        const midP = easeOutCubic(Math.max(0, Math.min(1, (progress - 0.28) / 0.52)));
        const frontP = easeOutCubic(Math.max(0, Math.min(1, (progress - 0.40) / 0.55)));

        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scaleMult * breath, scaleMult * breath);
        ctx.rotate(sway * 0.35);

        // Soft ambient glow behind the bouquet
        const heroHalo = ctx.createRadialGradient(0, -135, 16, 0, -135, 225);
        heroHalo.addColorStop(0, `rgba(255, 195, 210, ${0.18 * progress})`);
        heroHalo.addColorStop(0.55, `rgba(140, 185, 255, ${0.09 * progress})`);
        heroHalo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = heroHalo;
        ctx.beginPath();
        ctx.arc(0, -135, 225, 0, Math.PI * 2);
        ctx.fill();

        // 1. Bundled emerald point-line stems
        drawPointCloudLayer(bouquetCloud.stems, stemP, pxTilt * 0.15, pyTilt * 0.15, 1, 2.2);

        // 2. Back / Top Center-Right: Sunflower
        drawPointCloudLayer(bouquetCloud.sunflower, backP, pxTilt * 0.35, pyTilt * 0.35, 1, 3.0);

        // 3. Back / Top Left: Red Spider Lily + arching golden-tipped filaments
        drawPointCloudLayer(bouquetCloud.spider, backP, pxTilt * 0.4, pyTilt * 0.4, 1, 3.4);
        if (backP > 0.12) {
          const filP = easeOutCubic(Math.min(1, (backP - 0.12) / 0.88));
          ctx.save();
          ctx.translate(pxTilt * 0.4, pyTilt * 0.4);
          bouquetCloud.spiderFilaments.forEach((f) => {
            const steps = 22;
            const maxStep = Math.floor(steps * filP);
            for (let i = 0; i <= maxStep; i++) {
              const t = i / steps;
              const mt = 1 - t;
              const fx = mt * mt * f.sx + 2 * mt * t * f.cx + t * t * f.ex;
              const fy = mt * mt * f.sy + 2 * mt * t * f.cy + t * t * f.ey;
              ctx.globalAlpha = 0.82 * filP;
              ctx.fillStyle = t > 0.75 ? '#ff4754' : '#e81b25';
              ctx.fillRect(fx - 0.75, fy - 0.75, 1.5, 1.5);
            }
            if (filP > 0.85) {
              const tw = 0.75 + 0.25 * Math.sin(globalTime * 4.2 + f.tw);
              ctx.globalAlpha = tw;
              ctx.fillStyle = '#ffe64d';
              ctx.shadowColor = '#ffd43b';
              ctx.shadowBlur = 7;
              ctx.beginPath();
              ctx.arc(f.ex, f.ey, 2.2, 0, Math.PI * 2);
              ctx.fill();
              ctx.shadowBlur = 0;
            }
          });
          ctx.restore();
        }

        // 4. Mid Right: Blue-Violet Hydrangea
        drawPointCloudLayer(bouquetCloud.hydrangea, midP, pxTilt * 0.65, pyTilt * 0.65, 1, 3.6);

        // 5. Center Focal Point: Magenta-Pink Stargazer Lily + 6 curving stamens
        drawPointCloudLayer(bouquetCloud.lily, midP, pxTilt * 0.85, pyTilt * 0.85, 1, 3.5);
        if (midP > 0.2) {
          const stP = easeOutCubic(Math.min(1, (midP - 0.2) / 0.8));
          ctx.save();
          ctx.translate(pxTilt * 0.85, pyTilt * 0.85);
          bouquetCloud.lilyStamens.forEach((s) => {
            const steps = 16;
            const maxStep = Math.floor(steps * stP);
            for (let i = 0; i <= maxStep; i++) {
              const t = i / steps;
              const mt = 1 - t;
              const sx = mt * mt * s.sx + 2 * mt * t * s.cx + t * t * s.ex;
              const sy = mt * mt * s.sy + 2 * mt * t * s.cy + t * t * s.ey;
              ctx.globalAlpha = 0.9 * stP;
              ctx.fillStyle = '#d7e85a';
              ctx.fillRect(sx - 0.9, sy - 0.9, 1.8, 1.8);
            }
            if (stP > 0.82) {
              ctx.globalAlpha = 0.95;
              ctx.fillStyle = '#ff8c1a';
              ctx.shadowColor = '#ffa94d';
              ctx.shadowBlur = 6;
              ctx.beginPath();
              ctx.ellipse(s.ex, s.ey, 3.4, 1.9, 0.4, 0, Math.PI * 2);
              ctx.fill();
              ctx.shadowBlur = 0;
            }
          });
          ctx.restore();
        }

        // 6. Front / Bottom Left: Deep Crimson Rose
        drawPointCloudLayer(bouquetCloud.crimsonRose, frontP, pxTilt * 1.05, pyTilt * 1.05, 1, 3.8);

        // 7. Front / Bottom Right: Dusty Pink / Rose-Mauve Rose
        drawPointCloudLayer(bouquetCloud.dustyRose, frontP, pxTilt * 1.05, pyTilt * 1.05, 1, 3.8);

        ctx.restore();
      }

      // =========================================================================
      // 7. MAIN ANIMATION LOOP WITH SMOOTH CROSS-FADING
      // =========================================================================
      function render(now) {
        const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
        lastTimestamp = now;
        globalTime += dt;
        sceneTime += dt;
        transitionAlpha = Math.min(1, transitionAlpha + dt * 1.45);

        pointer.x += (pointer.targetX - pointer.x) * dt * 3;
        pointer.y += (pointer.targetY - pointer.y) * dt * 3;

        const moonX = W * 0.5 + pointer.x * 8;
        const moonY = H * 0.36 + pointer.y * 6;
        const moonR = Math.min(W, H) * 0.135;

        if (scene === 1) {
          drawNightSky(0);
          drawAurora(0.42, -30);
          updateAndDrawShootingStars(dt, true);
          drawMoon(moonX, moonY, moonR, 0.85);
          drawClouds(dt, false);
          drawSnow(dt, 0.45);
        } else if (scene === 2) {
          drawNightSky(0);
          drawAurora(0.75, -18);
          updateAndDrawShootingStars(dt, true);
          drawMoon(moonX, moonY, moonR, 1.05);

          const p = Math.min(sceneTime / 3.8, 1);
          const sx = -240 + (W + 480) * p;
          const sy = moonY + Math.sin(p * Math.PI) * -55 + 15;
          drawClouds(dt, p > 0.12);
          drawSanta(sx, sy, Math.min(1, W / 780) * 0.94, true, false, false);
          spawnStardust(sx - 55, sy + 6, 3, 'gold');

          drawSnow(dt, 0.85);
          updateAndDrawParticles(dt);

          if (sceneTime >= 3.9) goToScene(3);
        } else if (scene === 3) {
          const panE = easeInOutCubic(Math.min(sceneTime / 4.2, 1));
          const skyOffset = panE * 85;
          drawNightSky(skyOffset);
          drawAurora(0.95, -skyOffset * 0.35);
          updateAndDrawShootingStars(dt, true);
          drawMoon(moonX, moonY - skyOffset * 0.7, moonR * (1 - panE * 0.25), 1.0);

          const p = Math.min(sceneTime / 4.0, 1);
          const sx = W + 240 - (W + 480) * p;
          const sy = moonY + Math.sin(p * Math.PI) * -22 + panE * 65;
          drawSanta(sx, sy, Math.min(1, W / 760) * 1.0, false, false, false);
          spawnStardust(sx + 55, sy + 6, 2, 'gold');

          drawSnow(dt, 0.95);
          updateAndDrawParticles(dt);

          if (sceneTime >= 4.2) goToScene(4);
        } else if (scene === 4) {
          const easeV = easeOutCubic(Math.min(sceneTime / 1.4, 1));
          drawNightSky(95);
          drawAurora(1.0, -35);
          updateAndDrawShootingStars(dt, true);
          drawMoon(moonX, moonY - 125, moonR * 0.68, 0.9);
          drawVillage((1 - easeV) * 160);

          const mainCabin = villageCabins[2];
          const targetX = mainCabin.x + mainCabin.w * 0.25;
          const targetY = mainCabin.y - mainCabin.h * 1.95;

          const dp = easeOutCubic(Math.min(sceneTime / 2.2, 1));
          const sx = W * 0.85 + (targetX - W * 0.85) * dp;
          const sy = H * 0.14 + (targetY - H * 0.14) * dp;
          drawSanta(sx, sy, Math.min(0.95, W / 820), false, sceneTime >= 2.2, false);
          spawnStardust(sx + 40, sy + 6, 1, 'gold');

          if (sceneTime > 2.6) {
            const dropT = (sceneTime - 2.6) / 1.1;
            const gx = targetX;
            const gy = targetY + 18 + Math.min(dropT, 1) * 95;
            ctx.save();
            ctx.fillStyle = '#ffd470';
            ctx.shadowColor = '#ffb84d';
            ctx.shadowBlur = 18;
            ctx.fillRect(gx - 9, gy - 9, 18, 18);
            ctx.restore();
            spawnStardust(gx, gy, 2, 'gold');
          }

          drawSnow(dt, 1.0);
          updateAndDrawParticles(dt);

          if (sceneTime >= 3.9) goToScene(5);
        } else if (scene === 5) {
          drawCabinInterior(easeOutCubic(transitionAlpha));

          const gx = (giftOpened && W >= 768) ? W * 0.30 : W * 0.5;
          const floorY = H * 0.72 + 76;
          giftHitbox = { x: gx, y: floorY, r: 100 };

          if (!giftOpened) {
            const dropP = Math.min(sceneTime / 1.1, 1);
            const bounce = dropP < 1 ? dropP * dropP : 1;
            if (dropP >= 1 && !giftLanded) {
              giftLanded = true;
              spawnLandingPuff(gx, floorY);
              updateUIForScene(5);
            }
            drawGiftBox(gx, -40 + (floorY + 40) * bounce, 0, giftLanded);
          } else {
            giftPopProgress = Math.min(1, giftPopProgress + dt * 0.75);
            drawTeddyBear(gx, floorY, giftPopProgress);
            drawGiftBox(gx, floorY, Math.min(giftPopProgress * 1.5, 1), false);

            if (!bouquetRevealed) {
              if (giftPopProgress > 0.35 && ui.scene5Letter.classList.contains('ui-hidden')) {
                updateUIForScene(5);
              }
            } else {
              bouquetProgress = Math.min(1, bouquetProgress + dt * 0.46);
              bouquetDimAlpha = Math.min(1, bouquetDimAlpha + dt * 1.45);

              // Gently dim & focus the cabin background behind the hero bouquet
              const dimE = easeOutCubic(bouquetDimAlpha);
              ctx.save();
              const dimGrad = ctx.createRadialGradient(W * 0.5, H * 0.46, Math.min(W, H) * 0.12, W * 0.5, H * 0.46, Math.max(W, H) * 0.75);
              dimGrad.addColorStop(0, `rgba(10, 14, 30, ${0.42 * dimE})`);
              dimGrad.addColorStop(1, `rgba(3, 6, 16, ${0.78 * dimE})`);
              ctx.fillStyle = dimGrad;
              ctx.fillRect(0, 0, W, H);
              ctx.restore();

              // Rise smoothly out of the gift box and glide/zoom to screen center
              const moveE = easeInOutCubic(Math.min(1, bouquetProgress / 0.55));
              const startX = gx;
              const startY = floorY - 58;
              const targetX = W * 0.5;
              const targetY = H * 0.62;
              const heroScale = Math.min(1.38, Math.max(0.72, Math.min(W, H) / 480));
              const bx = startX + (targetX - startX) * moveE;
              const by = startY + (targetY - startY) * moveE - Math.sin(moveE * Math.PI) * 32;
              const curScale = 0.48 + (heroScale - 0.48) * moveE;

              drawPointCloudPortrait(bouquetProgress);
              drawFiveFlowerBouquet(bx, by, bouquetProgress, curScale);
              updateAndDrawBouquetPollen(dt, bx, by, curScale, bouquetProgress);

              if (bouquetProgress >= 0.88 && ui.scene5BouquetNext.classList.contains('ui-hidden')) {
                updateUIForScene(5);
              }
            }
          }
          updateAndDrawParticles(dt);
        } else if (scene === 6) {
          drawNightSky(0);
          drawAurora(1.05, 0);
          updateAndDrawShootingStars(dt, true);
          // Moon strictly upper-left so it never overlaps the right-aligned greeting text
          drawMoon(W * 0.19, H * 0.25, moonR * 0.74, 1.0);
          drawSnow(dt, 0.95);

          // Santa flies right-to-left toward the moon and exits off the left edge
          const p = Math.min(sceneTime / 8.2, 1);
          const sx = (W + 220) - (W + 520) * p;
          const sy = H * 0.72 - H * 0.50 * Math.pow(p, 0.82);
          const sScale = Math.max(0.55, (1.0 - p * 0.35) * Math.min(0.95, W / 820));
          drawSanta(sx, sy, sScale, false, true, false, CONFIG.santaShoutText);
          if (p < 1) spawnStardust(sx + 35 * sScale, sy + 6, 2, 'gold');

          if (!santaShoutPlayed && sceneTime > 0.6) {
            santaShoutPlayed = true;
            AudioEngine.playSantaGreeting();
          }

          if (!finaleFireworksPlayed && sceneTime >= 6.1) {
            finaleFireworksPlayed = true;
            const burstX = Math.max(70, Math.min(W - 70, sx + 70 * sScale));
            const burstY = Math.max(H * 0.14, sy - 34);
            spawnFireworkBurst(burstX, burstY);
            spawnFireworkBurst(Math.min(W - 70, burstX + W * 0.15), Math.max(H * 0.12, burstY - H * 0.11));
            spawnFireworkBurst(Math.min(W - 70, burstX + W * 0.29), burstY + H * 0.06);
            AudioEngine.playFirework();
          }

          // Cozy frost-rimmed window frame + frost crystal corners + warm sill candle
          const frameThick = Math.min(W, H) * 0.045;
          drawWindowFrostCorners(frameThick);
          ctx.save();
          ctx.strokeStyle = 'rgba(26, 16, 11, 0.88)';
          ctx.lineWidth = frameThick;
          ctx.strokeRect(0, 0, W, H);
          ctx.restore();
          drawWindowSillCandle(frameThick);

          updateAndDrawParticles(dt);
          updateAndDrawFireworks(dt);
          if (sceneTime > 0.7 && ui.scene6.classList.contains('ui-hidden')) {
            updateUIForScene(6);
          }
        }

        bouquetImpulse = Math.max(0, bouquetImpulse - dt * 0.14);
        updateAndDrawPointerSparkles(dt);
        requestAnimationFrame(render);
      }

      function drawWindowFrostCorners(frameThick) {
        const inset = frameThick * 0.45;
        const corners = [
          { x: inset, y: inset, sx: 1, sy: 1 },
          { x: W - inset, y: inset, sx: -1, sy: 1 },
          { x: inset, y: H - inset, sx: 1, sy: -1 },
          { x: W - inset, y: H - inset, sx: -1, sy: -1 }
        ];
        const size = Math.min(W, H) * 0.13;

        ctx.save();
        corners.forEach((c) => {
          ctx.save();
          ctx.translate(c.x, c.y);
          ctx.scale(c.sx, c.sy);

          const frostGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, size * 1.15);
          frostGrad.addColorStop(0, 'rgba(215, 240, 255, 0.32)');
          frostGrad.addColorStop(0.55, 'rgba(185, 225, 255, 0.10)');
          frostGrad.addColorStop(1, 'rgba(185, 225, 255, 0)');
          ctx.fillStyle = frostGrad;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.arc(0, 0, size * 1.15, 0, Math.PI * 0.5);
          ctx.closePath();
          ctx.fill();

          ctx.strokeStyle = 'rgba(230, 246, 255, 0.42)';
          ctx.lineWidth = 1.1;
          for (let i = 0; i < 5; i++) {
            const ang = (i / 4) * (Math.PI * 0.42) + 0.06;
            const len = size * (0.55 + (i % 2) * 0.25);
            const ex = Math.cos(ang) * len;
            const ey = Math.sin(ang) * len;
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(ex, ey);
            ctx.stroke();

            // Delicate ice crystal branches
            const bx = ex * 0.6;
            const by = ey * 0.6;
            ctx.beginPath();
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + Math.cos(ang + 0.5) * 10, by + Math.sin(ang + 0.5) * 10);
            ctx.moveTo(bx, by);
            ctx.lineTo(bx + Math.cos(ang - 0.5) * 10, by + Math.sin(ang - 0.5) * 10);
            ctx.stroke();
          }
          ctx.restore();
        });
        ctx.restore();
      }

      function drawWindowSillCandle(frameThick) {
        const sillY = H - frameThick * 0.48;
        const cx = W * 0.14;
        const flicker = 0.9 + Math.sin(globalTime * 11.5) * 0.1 + Math.cos(globalTime * 17) * 0.05;

        ctx.save();
        // Warm golden halo reflecting off the cold glass
        const glow = ctx.createRadialGradient(cx, sillY - 36, 4, cx, sillY - 36, 95 * flicker);
        glow.addColorStop(0, 'rgba(255, 215, 130, 0.55)');
        glow.addColorStop(0.45, 'rgba(255, 165, 70, 0.18)');
        glow.addColorStop(1, 'rgba(255, 150, 50, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(cx, sillY - 36, 95 * flicker, 0, Math.PI * 2);
        ctx.fill();

        // Brass candle holder
        ctx.fillStyle = '#b45309';
        ctx.beginPath();
        ctx.ellipse(cx, sillY, 15, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cream wax body
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath();
        ctx.roundRect(cx - 6.5, sillY - 28, 13, 28, 2);
        ctx.fill();

        // Wick
        ctx.strokeStyle = '#292524';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(cx, sillY - 28);
        ctx.lineTo(cx, sillY - 33);
        ctx.stroke();

        // Flickering flame
        const sway = Math.sin(globalTime * 9.5) * 1.6;
        ctx.fillStyle = '#ff9800';
        ctx.beginPath();
        ctx.moveTo(cx, sillY - 32);
        ctx.quadraticCurveTo(cx - 5 + sway * 0.5, sillY - 39, cx + sway, sillY - 46 * (0.95 + flicker * 0.05));
        ctx.quadraticCurveTo(cx + 5 + sway * 0.5, sillY - 39, cx, sillY - 32);
        ctx.fill();

        ctx.fillStyle = '#fffbeb';
        ctx.beginPath();
        ctx.ellipse(cx + sway * 0.3, sillY - 36.5, 2.1, 4.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Soft fairy light dots along bottom sill
        for (let i = 0; i < 7; i++) {
          const lx = W * (0.24 + i * 0.09);
          const ly = sillY + 3 + Math.sin(i * 1.7) * 2;
          const la = 0.45 + 0.45 * Math.sin(globalTime * 3.1 + i * 1.3);
          ctx.fillStyle = `rgba(255, 224, 150, ${la})`;
          ctx.shadowColor = '#ffcb6b';
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(lx, ly, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // =========================================================================
      // 7b. INTERACTIVE GOLDEN STARDUST POINTER TRAIL
      // =========================================================================
      const pointerSparkles = [];
      let lastSparkleTime = 0;

      function spawnPointerSparkle(x, y, isBurst = false) {
        const now = performance.now();
        if (!isBurst && (now - lastSparkleTime < 22 || pointerSparkles.length > 75)) return;
        lastSparkleTime = now;
        const count = isBurst ? 10 : 1;
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = isBurst ? (28 + Math.random() * 55) : 16;
          pointerSparkles.push({
            x: x + (Math.random() - 0.5) * 8,
            y: y + (Math.random() - 0.5) * 8,
            vx: isBurst ? Math.cos(angle) * speed : (Math.random() - 0.5) * 24,
            vy: isBurst ? Math.sin(angle) * speed - 12 : -14 - Math.random() * 24,
            size: isBurst ? (1.8 + Math.random() * 2.5) : (1.5 + Math.random() * 2.2),
            color: (i % 3 === 0) ? '#e0f2fe' : '#ffe6a3',
            life: 1,
            decay: isBurst ? (1.0 + Math.random() * 0.6) : (1.2 + Math.random() * 0.8)
          });
        }
      }

      function updateAndDrawPointerSparkles(dt) {
        if (pointerSparkles.length === 0) return;
        ctx.save();
        for (let i = pointerSparkles.length - 1; i >= 0; i--) {
          const s = pointerSparkles[i];
          s.x += s.vx * dt;
          s.y += s.vy * dt;
          s.life -= s.decay * dt;
          if (s.life <= 0) {
            pointerSparkles.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = Math.max(0, s.life * 0.88);
          ctx.fillStyle = s.color;
          ctx.shadowColor = '#ffb84d';
          ctx.shadowBlur = 8;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.size * s.life, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      window.addEventListener('pointermove', (e) => {
        spawnPointerSparkle(e.clientX, e.clientY, false);
        if (scene === 5 && giftOpened) {
          bouquetImpulse = Math.min(0.11, bouquetImpulse + 0.008);
        }
      });
      window.addEventListener('pointerdown', (e) => {
        spawnPointerSparkle(e.clientX, e.clientY, true);
        if (scene === 5 && giftOpened) {
          bouquetImpulse = 0.11;
        }
      });
      window.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
          spawnPointerSparkle(e.touches[0].clientX, e.touches[0].clientY, false);
        }
      }, { passive: true });

      // =========================================================================
      // 8. INTERACTIVE EVENT LISTENERS
      // =========================================================================
      document.getElementById('startBtn').addEventListener('click', () => {
        AudioEngine.enable();
        goToScene(2);
      });
      document.getElementById('giftPromptBtn').addEventListener('click', openGift);
      canvas.addEventListener('click', (e) => {
        if (scene === 5 && giftLanded && !giftOpened) {
          if (Math.hypot(e.clientX - giftHitbox.x, e.clientY - (giftHitbox.y - 30)) < giftHitbox.r * 1.25) {
            openGift();
          }
        }
      });
      document.getElementById('viewBouquetBtn').addEventListener('click', revealBouquet);
      document.getElementById('lookWindowBtn').addEventListener('click', () => goToScene(6));
      document.getElementById('replayBtn').addEventListener('click', () => goToScene(1));
      window.addEventListener('keydown', (e) => {
        if (e.key === 'm' || e.key === 'M') {
          document.getElementById('audioToggle').click();
        }
      });

      resizeCanvas();
      initPointCloudPortrait();
      updateUIForScene(1);

      window.addEventListener('load', () => {
        lastTimestamp = performance.now();
        requestAnimationFrame(render);
      });
      if (document.readyState === 'complete') {
        lastTimestamp = performance.now();
        requestAnimationFrame(render);
      }
    }());
