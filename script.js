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
      window.addEventListener('deviceorientation', (e) => {
        if (e.gamma !== null && e.beta !== null) {
          pointer.targetX = Math.max(-1, Math.min(1, e.gamma / 28));
          pointer.targetY = Math.max(-1, Math.min(1, (e.beta - 38) / 28));
        }
      });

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
          this.stopFireplaceCrackle();
        },
        playCrystalChime() {
          if (!this.enabled || !this.ctx) return;
          [1318.5, 1760, 2093].forEach((freq, i) => {
            setTimeout(() => this.playChime(freq, 0.055, 1.3), i * 55);
          });
        },
        playTreeMagicRise() {
          if (!this.enabled || !this.ctx) return;
          const notes = [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.5, 1567.98, 1975.53, 2093.0];
          notes.forEach((freq, i) => {
            setTimeout(() => {
              if (this.enabled) this.playChime(freq, 0.048, 2.2);
            }, i * 195);
          });
        },
        playTrainWhistle() {
          if (!this.enabled || !this.ctx) return;
          const now = this.ctx.currentTime;
          [659.25, 830.61].forEach((freq) => {
            const osc = this.ctx.createOscillator();
            const g = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime(0.06, now + 0.05);
            g.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
            osc.connect(g);
            g.connect(this.ctx.destination);
            osc.start(now);
            osc.stop(now + 0.45);
          });
        },
        playDrumTap() {
          if (!this.enabled || !this.ctx) return;
          const now = this.ctx.currentTime;
          const osc = this.ctx.createOscillator();
          const g = this.ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(165, now);
          osc.frequency.exponentialRampToValueAtTime(58, now + 0.14);
          g.gain.setValueAtTime(0.16, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          osc.connect(g);
          g.connect(this.ctx.destination);
          osc.start(now);
          osc.stop(now + 0.18);
        },
        crackleTimer: null,
        startFireplaceCrackle() {
          if (this.crackleTimer || !this.enabled || !this.ctx) return;
          const scheduleSnap = () => {
            if (!this.enabled || scene !== 5) {
              this.crackleTimer = null;
              return;
            }
            if (this.ctx) {
              const now = this.ctx.currentTime;
              const bufSize = Math.floor(this.ctx.sampleRate * 0.035);
              const buf = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
              const data = buf.getChannelData(0);
              for (let i = 0; i < bufSize; i++) {
                data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufSize * 0.22));
              }
              const src = this.ctx.createBufferSource();
              src.buffer = buf;
              const filter = this.ctx.createBiquadFilter();
              filter.type = 'bandpass';
              filter.frequency.value = 1100 + Math.random() * 1900;
              filter.Q.value = 1.4;
              const gain = this.ctx.createGain();
              gain.gain.setValueAtTime(0.018 + Math.random() * 0.025, now);
              src.connect(filter);
              filter.connect(gain);
              gain.connect(this.ctx.destination);
              src.start(now);
            }
            this.crackleTimer = setTimeout(scheduleSnap, 140 + Math.random() * 380);
          };
          scheduleSnap();
        },
        stopFireplaceCrackle() {
          if (this.crackleTimer) {
            clearTimeout(this.crackleTimer);
            this.crackleTimer = null;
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
      let treeHitbox = { x: 0, y: 0, w: 0, h: 0 };
      let teddyHitbox = { x: 0, y: 0, r: 44 };
      let fireplaceHitbox = { x: 0, y: 0, w: 0, h: 0 };
      let trainHitbox = { x: 0, y: 0, r: 42 };
      let rockingHorseHitbox = { x: 0, y: 0, r: 36 };
      let drumHitbox = { x: 0, y: 0, r: 28 };
      let topHitbox = { x: 0, y: 0, r: 24 };
      let leftGlobeHitbox = { x: 0, y: 0, r: 0 };
      let rightGlobeHitbox = { x: 0, y: 0, r: 0 };
      let leftGlobeShake = 0;
      let rightGlobeShake = 0;
      let teddyHop = 0;
      let fireStoke = 0;
      let trainBoost = 0;
      let horseRockBoost = 0;
      let drumBounce = 0;
      let topSpinBoost = 0;
      let floatingHearts = [];
      let swipeStart = null;
      let treeCascadeMode = false;
      let skyLanterns = [];
      let lanternTapCount = 0;
      let giftLanded = false;
      let giftOpened = false;
      let giftPopProgress = 0;
      let bouquetRevealed = false;
      let bouquetProgress = 0;
      let bouquetDimAlpha = 0;
      let bouquetPollen = [];
      let santaShoutPlayed = false;
      let finaleFireworksPlayed = false;
      let treeMagicSoundPlayed = false;
      let treeStarBurstPlayed = false;
      let scene6TreeHitbox = { x: 0, y: 0, r: 0 };

      const ui = {
        scene1: document.getElementById('scene1Overlay'),
        scene5Prompt: document.getElementById('scene5Prompt'),
        scene5Letter: document.getElementById('scene5Letter'),
        scene5BouquetNext: document.getElementById('scene5BouquetNext'),
        scene6: document.getElementById('scene6Overlay'),
        snapshotBtn: document.getElementById('snapshotBtn'),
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
        if (ui.snapshotBtn) {
          const showSnap = (s === 5 && bouquetRevealed && bouquetProgress >= 0.7) || (s === 6 && sceneTime > 0.7);
          ui.snapshotBtn.className = `ui-layer ${showSnap ? 'ui-visible' : 'ui-hidden'} fixed top-4 z-50 flex items-center justify-center w-11 h-11 rounded-full bg-slate-900/55 border border-amber-200/35 text-amber-100 hover:bg-slate-800/75 hover:border-amber-200/65 backdrop-blur-md transition-all cursor-pointer shadow-lg`;
        }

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
          leftGlobeShake = 0;
          rightGlobeShake = 0;
          treeCascadeMode = false;
          skyLanterns = [];
          santaShoutPlayed = false;
          finaleFireworksPlayed = false;
          treeMagicSoundPlayed = false;
          treeStarBurstPlayed = false;
          stardust = [];
          burstParticles = [];
          fireworkParticles = [];
          fireworkRockets = [];
          fireworkFlashes = [];
          nextAutoFireworkTime = 0.9;
          shootingStars = [];
          AudioEngine.stopFireplaceCrackle();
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
          leftGlobeShake = 0;
          rightGlobeShake = 0;
          if (AudioEngine.enabled) AudioEngine.startFireplaceCrackle();
        }
        if (next === 6) {
          AudioEngine.stopFireplaceCrackle();
          skyLanterns = [];
          lanternTapCount = 0;
          fireworkParticles = [];
          fireworkRockets = [];
          fireworkFlashes = [];
          nextAutoFireworkTime = 0.9;
          santaShoutPlayed = false;
          finaleFireworksPlayed = false;
          treeMagicSoundPlayed = false;
          treeStarBurstPlayed = false;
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
      let fireworkRockets = [];
      let fireworkFlashes = [];
      let nextAutoFireworkTime = 0.9;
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
      // 4b. POINT-CLOUD SNOW GLOBES (Left & Right of Bouquet)
      // =========================================================================
      let snowGlobeLeft = null;
      let snowGlobeRight = null;

      function initPointCloudSnowGlobes() {
        let seed = 20261225;
        const rand = () => {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          return seed / 4294967296;
        };

        function buildGlobe(variant) {
          const pts = [];
          const R = 64;
          const add = (x, y, s, c, a = 0.9) => {
            const ang = rand() * Math.PI * 2;
            const rad = 30 + rand() * 85;
            pts.push({
              x, y,
              sx: x + Math.cos(ang) * rad,
              sy: y + Math.sin(ang) * rad - 18,
              s, c, a,
              tw: rand() * 6.28
            });
          };

          // 1. Ornate pedestal base (y: 44 .. 78)
          for (let i = 0; i < 240; i++) {
            const u = rand(); // 0..1 top to bottom
            const halfW = 36 + u * 16 + Math.sin(u * Math.PI) * 5;
            const bx = (rand() - 0.5) * 2 * halfW;
            const by = 44 + u * 32;
            const isRim = u < 0.14 || u > 0.88 || Math.abs(bx) > halfW - 3;
            const col = isRim ? '#ffd62e' : (u < 0.5 ? '#8f384a' : '#5e1a28');
            add(bx, by, isRim ? 1.55 : 1.35, col, isRim ? 0.94 : 0.85);
          }
          // Gold filigree band on base
          for (let i = -8; i <= 8; i++) {
            add(i * 4.6, 59 + Math.sin(i * 0.8) * 2.5, 1.7, '#fff3a8', 0.95);
          }

          // 2. Snowy ground mound inside globe (y: 26 .. 45)
          for (let i = 0; i < 160; i++) {
            const mx = (rand() - 0.5) * 92;
            const maxY = Math.sqrt(Math.max(0, R * R - mx * mx)) * 0.72;
            const my = 28 + rand() * Math.max(4, maxY - 22);
            if (mx * mx + my * my <= (R - 3) * (R - 3)) {
              add(mx, my, 1.25 + rand() * 0.7, rand() < 0.7 ? '#fff8eb' : '#d6f0ff', 0.88);
            }
          }

          // 3. Miniature winter scene inside the dome
          if (variant === 'tree') {
            // Point-cloud Christmas tree
            for (let i = 0; i < 230; i++) {
              const u = rand(); // 0 top .. 1 bottom
              const w = 2 + u * 28;
              const tx = (rand() - 0.5) * 2 * w;
              const ty = -34 + u * 64;
              const isSnow = rand() < 0.22;
              const isOrnament = !isSnow && rand() < 0.14;
              const col = isSnow ? '#fff8eb' : (isOrnament ? (rand() < 0.5 ? '#ffd62e' : '#ff5c77') : (rand() < 0.5 ? '#2d963e' : '#56c260'));
              add(tx, ty, isOrnament ? 1.8 : 1.35, col, 0.92);
            }
            // Golden star on top of tree
            for (let k = 0; k < 14; k++) {
              const a = (k / 14) * Math.PI * 2;
              const r = (k % 2 === 0) ? 5.5 : 2.3;
              add(Math.cos(a) * r, -39 + Math.sin(a) * r, 1.6, '#ffe64d', 0.98);
            }
          } else {
            // Point-cloud Snowman
            // Body & head
            for (let i = 0; i < 140; i++) {
              const r = Math.sqrt(rand()) * 17;
              const a = rand() * Math.PI * 2;
              add(Math.cos(a) * r, 16 + Math.sin(a) * r * 0.9, 1.35, '#fff8eb', 0.92);
            }
            for (let i = 0; i < 95; i++) {
              const r = Math.sqrt(rand()) * 12;
              const a = rand() * Math.PI * 2;
              add(Math.cos(a) * r, -8 + Math.sin(a) * r, 1.3, '#fff8eb', 0.94);
            }
            // Crimson scarf
            for (let i = 0; i < 36; i++) {
              add((rand() - 0.5) * 22, 3 + (rand() - 0.5) * 4, 1.45, '#e81b25', 0.95);
            }
            // Top hat & carrot nose
            for (let i = 0; i < 42; i++) {
              add((rand() - 0.5) * 16, -21 - rand() * 11, 1.35, '#334155', 0.9);
            }
            add(2, -8, 1.9, '#ff8c1a', 0.98);
            // Tiny golden crescent moon in upper corner of dome
            for (let i = 0; i < 24; i++) {
              const a = -0.7 + (i / 24) * 3.4;
              add(24 + Math.cos(a) * 8, -28 + Math.sin(a) * 8, 1.4, '#ffe64d', 0.95);
            }
          }

          // 4. Frosted glass dome rim + curved highlight arc
          for (let i = 0; i < 220; i++) {
            const a = (i / 220) * Math.PI * 2;
            if (Math.sin(a) > 0.72) continue; // open at base
            const gx = Math.cos(a) * R;
            const gy = Math.sin(a) * R;
            const isTopArc = Math.sin(a) < -0.25;
            const col = isTopArc ? '#e0f4ff' : '#93dcff';
            add(gx, gy, isTopArc ? 1.55 : 1.25, col, isTopArc ? 0.9 : 0.65);
          }
          // Specular glass highlight curve (upper-left)
          for (let i = 0; i < 36; i++) {
            const a = Math.PI * 1.12 + (i / 36) * 0.75;
            add(Math.cos(a) * (R - 7), Math.sin(a) * (R - 7), 1.5, '#ffffff', 0.85);
          }

          // 5. Swirling internal snow specks inside dome
          const snow = [];
          for (let i = 0; i < 34; i++) {
            const r = Math.sqrt(rand()) * (R - 8);
            const a = rand() * Math.PI * 2;
            snow.push({
              x: Math.cos(a) * r,
              y: Math.sin(a) * r,
              s: 1.0 + rand() * 1.2,
              phase: rand() * 6.28,
              speed: 0.8 + rand() * 1.1
            });
          }

          return { pts, snow };
        }

        snowGlobeLeft = buildGlobe('tree');
        snowGlobeRight = buildGlobe('snowman');
      }

      function drawSingleSnowGlobe(globe, cx, cy, scale, progress, shake = 0) {
        if (!globe || progress <= 0.01) return;
        const formE = easeOutCubic(Math.min(1, progress / 0.88));
        const fadeIn = Math.min(1, progress * 1.45);
        const breath = 1 + Math.sin(globalTime * 1.4) * 0.012;
        const shakeRot = shake > 0 ? Math.sin(globalTime * 34) * shake * 0.16 : 0;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(scale * breath, scale * breath);
        if (shakeRot !== 0) ctx.rotate(shakeRot);

        // Soft icy-gold halo behind globe
        const halo = ctx.createRadialGradient(0, 0, 10, 0, 0, 92);
        halo.addColorStop(0, `rgba(180, 230, 255, ${(0.18 + shake * 0.16) * fadeIn})`);
        halo.addColorStop(0.6, `rgba(255, 224, 166, ${0.07 * fadeIn})`);
        halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(0, 0, 92, 0, Math.PI * 2);
        ctx.fill();

        const rotY = pointer.x * 0.28 + Math.sin(globalTime * 0.9) * 0.08 + (shake > 0 ? Math.sin(globalTime * 28) * shake * 0.2 : 0);
        const rotX = -pointer.y * 0.16;
        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        const pts = globe.pts;
        for (let i = 0; i < pts.length; i++) {
          const p = pts[i];
          const lx = p.sx + (p.x - p.sx) * formE;
          const ly = p.sy + (p.y - p.sy) * formE;
          // Approximate spherical/cylindrical 3D Z depth for genuine 3D rotation
          const lz = Math.sin(p.tw) * 14 * formE;

          const x1 = lx * cosY - lz * sinY;
          const z1 = lx * sinY + lz * cosY;
          const y2 = ly * cosX - z1 * sinX;
          const z2 = ly * sinX + z1 * cosX;
          const persp = 420 / (420 - z2);

          const px = x1 * persp;
          const py = y2 * persp;
          const sz = p.s * persp;
          const tw = 0.8 + 0.2 * Math.sin(globalTime * 3.2 + p.tw);
          ctx.globalAlpha = p.a * tw * fadeIn;
          ctx.fillStyle = p.c;
          ctx.fillRect(px - sz * 0.5, py - sz * 0.5, sz, sz);
        }

        // Gentle swirling internal snowflakes once formed (boosted when shaken)
        if (formE > 0.5) {
          const sAlpha = (formE - 0.5) * 2 * fadeIn;
          const swirlMult = 1 + shake * 6.5;
          const swirlAmp = 5 + shake * 18;
          globe.snow.forEach((sn) => {
            const sx = sn.x + Math.sin(globalTime * sn.speed * swirlMult + sn.phase) * swirlAmp;
            const sy = sn.y + Math.cos(globalTime * sn.speed * 0.8 * swirlMult + sn.phase) * (swirlAmp * 0.8);
            if (sx * sx + sy * sy < 58 * 58 && sy < 38) {
              ctx.globalAlpha = 0.85 * sAlpha;
              ctx.fillStyle = '#ffffff';
              ctx.fillRect(sx - sn.s * 0.5, sy - sn.s * 0.5, sn.s, sn.s);
            }
          });
        }

        ctx.restore();
      }

      function drawPointCloudSnowGlobes(progress, curScale) {
        if (progress <= 0.02 || !snowGlobeLeft || !snowGlobeRight) return;
        const isDesktop = W >= 768;
        const parX = pointer.x * 9;
        const parY = pointer.y * 7;

        const leftX = (isDesktop ? W * 0.20 : W * 0.17) + parX;
        const rightX = (isDesktop ? W * 0.80 : W * 0.83) + parX;
        const globeY = (isDesktop ? H * 0.56 : H * 0.72) + parY;
        const gScale = (isDesktop ? Math.min(1.12, Math.max(0.68, W / 1050)) : Math.min(0.68, W / 560)) * Math.min(1.05, curScale + 0.15);

        leftGlobeHitbox = { x: leftX, y: globeY, r: 78 * gScale };
        rightGlobeHitbox = { x: rightX, y: globeY, r: 78 * gScale };

        drawSingleSnowGlobe(snowGlobeLeft, leftX, globeY, gScale, progress, leftGlobeShake);
        drawSingleSnowGlobe(snowGlobeRight, rightX, globeY, gScale, progress, rightGlobeShake);
      }

      // =========================================================================
      // 4c. 3D POINT-CLOUD CHRISTMAS TREE (Scene 6 Finale Hero)
      // =========================================================================
      let scene6Tree = null;

      function initScene6ParticleTree() {
        let seed = 20261231;
        const rand = () => {
          seed = (seed * 1664525 + 1013904223) >>> 0;
          return seed / 4294967296;
        };

        const trunk = [];
        for (let i = 0; i < 95; i++) {
          const hNorm = -0.10 + rand() * 0.14; // below tree base up into bottom bough
          const ang = rand() * Math.PI * 2;
          const rNorm = 0.04 + rand() * 0.07;
          const cols = ['#92400e', '#b45309', '#d97706'];
          trunk.push({
            hNorm,
            rNorm,
            ang,
            s: 1.4 + rand() * 0.9,
            c: cols[i % cols.length],
            a: 0.85,
            tw: rand() * 6.28
          });
        }

        // Conical spiral particles (~1,150 dots) + spiral connecting rib points
        const branches = [];
        const spiralLinePts = [];
        const turns = 7.5;
        const leafCols = ['#2dd4bf', '#34d399', '#10b981', '#10b981', '#f0f9ff', '#fde68a'];

        // Primary luminous spiral ribbon
        const ribbonSteps = 220;
        for (let i = 0; i < ribbonSteps; i++) {
          const hNorm = i / (ribbonSteps - 1);
          const ang = hNorm * turns * Math.PI * 2;
          const rNorm = Math.max(0.02, (1 - hNorm) * 0.96);
          spiralLinePts.push({ hNorm, ang, rNorm });
        }

        // Dense evergreen + frosted + gold stardust particles around spiral & cones
        for (let i = 0; i < 1150; i++) {
          const hNorm = Math.pow(rand(), 0.92); // slightly denser at lower/mid boughs
          const baseAng = hNorm * turns * Math.PI * 2 + (rand() - 0.5) * 1.45;
          const tierWave = 0.86 + 0.14 * Math.sin(hNorm * turns * Math.PI * 2);
          const rNorm = Math.max(0.015, (1 - hNorm) * tierWave * (0.55 + rand() * 0.50));
          const c = leafCols[Math.floor(rand() * leafCols.length)];
          const isFrostOrGold = c === '#f0f9ff' || c === '#fde68a';
          branches.push({
            hNorm,
            ang: baseAng,
            rNorm,
            s: isFrostOrGold ? (1.45 + rand() * 1.1) : (1.25 + rand() * 1.05),
            c,
            a: isFrostOrGold ? 0.95 : (0.76 + rand() * 0.22),
            tw: rand() * 6.28
          });
        }

        // Festive ornaments/baubles + fairy light nodes
        const ornaments = [];
        const orbCols = ['#ff4d6d', '#ffd166', '#38bdf8', '#c084fc'];
        for (let i = 0; i < 54; i++) {
          const hNorm = 0.06 + (i / 54) * 0.88;
          const ang = hNorm * turns * Math.PI * 2 + (i % 2 === 0 ? 0.35 : -0.35);
          const rNorm = Math.max(0.06, (1 - hNorm) * 0.97);
          ornaments.push({
            hNorm,
            ang,
            rNorm,
            c: orbCols[i % orbCols.length],
            size: 2.8 + (i % 3) * 0.85,
            popDelay: i / 54,
            tw: rand() * 6.28
          });
        }

        scene6Tree = { trunk, branches, spiralLinePts, ornaments };
      }

      function drawScene6ParticleTree(dt) {
        if (!scene6Tree || sceneTime < 0.35) return;

        const isDesktop = W >= 768;
        const baseX = isDesktop ? W * 0.22 : W * 0.25;
        const baseY = isDesktop ? H * 0.88 : H * 0.85;
        const treeH = isDesktop ? H * 0.62 : H * 0.42;
        const baseR = isDesktop ? Math.min(W * 0.135, H * 0.21) : Math.min(W * 0.20, H * 0.16);

        scene6TreeHitbox = { x: baseX, y: baseY - treeH * 0.5, r: Math.max(baseR * 1.15, 70) };

        // Synced 3-Stage Build-Up Timings
        // Stage 1 (0.4s -> 2.6s): Bottom-to-top spiral assembly + Magic sound
        if (!treeMagicSoundPlayed && sceneTime >= 0.4) {
          treeMagicSoundPlayed = true;
          AudioEngine.playTreeMagicRise();
        }
        const buildRaw = Math.max(0, Math.min(1, (sceneTime - 0.4) / 2.2));
        const heightProgress = easeInOutCubic(buildRaw);

        // Stage 2 (2.6s -> 3.8s): Ornaments & garlands pop in
        const ornamentProgress = Math.max(0, Math.min(1, (sceneTime - 2.6) / 1.2));

        // Stage 3 (3.6s+): Golden 5-pointed star bursts at apex
        const starRaw = Math.max(0, Math.min(1, (sceneTime - 3.6) / 0.7));
        const starProgress = easeOutCubic(starRaw);

        const topX = baseX + pointer.x * 6;
        const topY = baseY - treeH + pointer.y * 4;
        if (!treeStarBurstPlayed && sceneTime >= 3.6) {
          treeStarBurstPlayed = true;
          spawnPointerSparkle(topX, topY, true);
          spawnStardust(topX, topY, 16, 'gold');
          AudioEngine.playCrystalChime();
        }

        const rotY = globalTime * 0.36 + pointer.x * 0.32;
        const rotX = -0.06 + pointer.y * 0.10;
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        const project = (hNorm, ang, rNorm) => {
          const r = rNorm * baseR;
          const a = ang + rotY;
          const lx = Math.cos(a) * r;
          const lz = Math.sin(a) * r;
          const ly = -hNorm * treeH;

          const y2 = ly * cosX - lz * sinX;
          const z2 = ly * sinX + lz * cosX;
          const persp = 540 / (540 - z2);
          const depthRatio = Math.max(0, Math.min(1, (z2 + baseR) / (2 * baseR)));
          return {
            x: lx * persp,
            y: y2 * persp,
            persp,
            depthBright: 0.42 + 0.58 * depthRatio
          };
        };

        ctx.save();
        ctx.translate(baseX + pointer.x * 6, baseY + pointer.y * 4);

        // Soft glowing emerald/gold aura beneath tree
        if (heightProgress > 0.05) {
          const aura = ctx.createRadialGradient(0, -treeH * 0.35, 10, 0, -treeH * 0.35, treeH * 0.65);
          aura.addColorStop(0, `rgba(45, 212, 191, ${0.14 * heightProgress})`);
          aura.addColorStop(0.55, `rgba(253, 230, 138, ${0.06 * heightProgress})`);
          aura.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(0, -treeH * 0.35, treeH * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }

        // 1. Trunk particles
        const trunkVis = Math.min(1, heightProgress * 4);
        if (trunkVis > 0.01) {
          scene6Tree.trunk.forEach((pt) => {
            const p = project(pt.hNorm, pt.ang, pt.rNorm);
            ctx.globalAlpha = pt.a * p.depthBright * trunkVis;
            ctx.fillStyle = pt.c;
            const sz = pt.s * p.persp;
            ctx.fillRect(p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
          });
        }

        // 2. Delicate connecting spiral garland line
        if (heightProgress > 0.02) {
          ctx.strokeStyle = 'rgba(167, 243, 208, 0.26)';
          ctx.lineWidth = 1.05;
          ctx.beginPath();
          let started = false;
          scene6Tree.spiralLinePts.forEach((sp) => {
            if (sp.hNorm > heightProgress) return;
            const p = project(sp.hNorm, sp.ang, sp.rNorm);
            if (!started) { ctx.moveTo(p.x, p.y); started = true; }
            else ctx.lineTo(p.x, p.y);
          });
          ctx.stroke();
        }

        // 3. Evergreen, snow-white & gold branch point-cloud
        const branchPts = scene6Tree.branches;
        for (let i = 0; i < branchPts.length; i++) {
          const pt = branchPts[i];
          if (pt.hNorm > heightProgress) continue;
          const p = project(pt.hNorm, pt.ang, pt.rNorm);
          const edgeBoost = (heightProgress - pt.hNorm < 0.08 && buildRaw < 1) ? 1.35 : 1;
          const tw = 0.78 + 0.22 * Math.sin(globalTime * 3.4 + pt.tw);
          ctx.globalAlpha = Math.min(1, pt.a * tw * p.depthBright * edgeBoost);
          ctx.fillStyle = pt.c;
          const sz = pt.s * p.persp * (edgeBoost > 1 ? 1.25 : 1);
          ctx.fillRect(p.x - sz * 0.5, p.y - sz * 0.5, sz, sz);
        }

        // Sweeping glowing construction ring at the build-up edge during Stage 1
        if (buildRaw > 0.02 && buildRaw < 0.99) {
          const ringR = Math.max(4, (1 - heightProgress) * baseR * 0.98);
          const ringY = -heightProgress * treeH;
          ctx.save();
          ctx.strokeStyle = 'rgba(253, 230, 138, 0.85)';
          ctx.shadowColor = '#fde68a';
          ctx.shadowBlur = 14;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.ellipse(0, ringY, ringR, ringR * 0.24, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // 4. Stage 2: Ornaments/Baubles popping in across the branches
        if (ornamentProgress > 0.01) {
          scene6Tree.ornaments.forEach((orb) => {
            const localP = Math.max(0, Math.min(1, (ornamentProgress - orb.popDelay * 0.75) / 0.25));
            if (localP <= 0.01) return;
            const pop = easeOutCubic(localP);
            const p = project(orb.hNorm, orb.ang, orb.rNorm);
            const tw = 0.75 + 0.25 * Math.sin(globalTime * 4.2 + orb.tw);
            const r = orb.size * p.persp * pop;

            ctx.save();
            ctx.globalAlpha = p.depthBright * tw * pop;
            ctx.fillStyle = orb.c;
            ctx.shadowColor = orb.c;
            ctx.shadowBlur = 10 * p.depthBright;
            ctx.beginPath();
            ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
            ctx.fill();
            // Specular highlight dot
            ctx.shadowBlur = 0;
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            ctx.arc(p.x - r * 0.3, p.y - r * 0.3, r * 0.32, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          });
        }

        // 5. Stage 3: Glowing 5-Pointed Golden Star at the Apex
        if (starProgress > 0.01) {
          const apex = project(1.02, 0, 0);
          const pulse = 1 + Math.sin(globalTime * 3.8) * 0.08;
          const starR = (isDesktop ? 18 : 13) * starProgress * pulse;

          ctx.save();
          ctx.translate(apex.x, apex.y);

          const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, starR * 2.8);
          halo.addColorStop(0, 'rgba(255, 245, 204, 0.92)');
          halo.addColorStop(0.4, 'rgba(255, 215, 0, 0.38)');
          halo.addColorStop(1, 'rgba(255, 215, 0, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, starR * 2.8, 0, Math.PI * 2);
          ctx.fill();

          ctx.rotate(Math.sin(globalTime * 1.4) * 0.08);
          ctx.fillStyle = '#fff5cc';
          ctx.shadowColor = '#ffd700';
          ctx.shadowBlur = 18;
          ctx.beginPath();
          for (let k = 0; k < 10; k++) {
            const r = k % 2 === 0 ? starR : starR * 0.42;
            const a = (k / 10) * Math.PI * 2 - Math.PI / 2;
            if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
            else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
          }
          ctx.closePath();
          ctx.fill();
          ctx.restore();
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

      const FIREWORK_PALETTES = [
        { outer: '#ff3b6b', inner: '#ffd166', glitter: '#fff4b8' }, // Ruby & Gold
        { outer: '#38bdf8', inner: '#a855f7', glitter: '#f0f9ff' }, // Electric Cyan & Violet
        { outer: '#34d399', inner: '#fde047', glitter: '#ffffff' }, // Emerald & Champagne
        { outer: '#fb7185', inner: '#fdba74', glitter: '#fff1f2' }, // Rose Magenta & Peach
        { outer: '#60a5fa', inner: '#f472b6', glitter: '#e0f2fe' }, // Royal Blue & Pink
        { outer: '#ffd166', inner: '#ff6b6b', glitter: '#fef9c3' }  // Golden Chrysanthemum
      ];

      function launchFireworkRocket(startX, targetX, targetY) {
        const pal = FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
        const startY = H * 0.94;
        const travelT = 0.72 + Math.random() * 0.28;
        const g = 240;
        const vx = (targetX - startX) / travelT;
        const vy = (targetY - startY - 0.5 * g * travelT * travelT) / travelT;
        fireworkRockets.push({
          x: startX,
          y: startY,
          vx,
          vy,
          g,
          targetY,
          palette: pal,
          tail: []
        });
      }

      function spawnFireworkBurst(x, y, paletteOverride) {
        const pal = paletteOverride || FIREWORK_PALETTES[Math.floor(Math.random() * FIREWORK_PALETTES.length)];
        const sizeScale = Math.max(0.72, Math.min(1.38, Math.min(W, H) / 680));

        // Bright expanding core flash
        fireworkFlashes.push({
          x, y,
          r: 18 * sizeScale,
          maxR: 135 * sizeScale,
          color: pal.inner,
          life: 1
        });

        // 1) Huge outer chrysanthemum / peony shell (125 particles)
        const outerCount = 125;
        for (let i = 0; i < outerCount; i++) {
          const angle = (i / outerCount) * Math.PI * 2 + (Math.random() - 0.5) * 0.06;
          const speed = (145 + Math.random() * 145) * sizeScale;
          fireworkParticles.push({
            x, y,
            tail: [{ x, y }],
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: (i % 5 === 0) ? pal.glitter : pal.outer,
            life: 1,
            decay: 0.34 + Math.random() * 0.24,
            width: 2.4 + Math.random() * 1.1,
            twinkle: false
          });
        }

        // 2) Contrasting inner pistil ring (48 particles)
        const innerCount = 48;
        for (let i = 0; i < innerCount; i++) {
          const angle = (i / innerCount) * Math.PI * 2 + Math.random() * 0.08;
          const speed = (65 + Math.random() * 62) * sizeScale;
          fireworkParticles.push({
            x, y,
            tail: [{ x, y }],
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: pal.inner,
            life: 1,
            decay: 0.42 + Math.random() * 0.22,
            width: 2.1,
            twinkle: false
          });
        }

        // 3) Lingering strobe glitter sparks (36 particles)
        for (let i = 0; i < 36; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = (45 + Math.random() * 185) * sizeScale;
          fireworkParticles.push({
            x, y,
            tail: [{ x, y }],
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            color: pal.glitter,
            life: 1,
            decay: 0.26 + Math.random() * 0.18,
            width: 1.8,
            twinkle: true,
            phase: Math.random() * 6.28
          });
        }
      }

      function updateAndDrawFireworks(dt) {
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';

        // Update & draw rising rockets
        for (let i = fireworkRockets.length - 1; i >= 0; i--) {
          const r = fireworkRockets[i];
          r.tail.push({ x: r.x, y: r.y });
          if (r.tail.length > 7) r.tail.shift();

          r.x += r.vx * dt;
          r.y += r.vy * dt;
          r.vy += r.g * dt;

          // Rocket trail glow
          if (r.tail.length > 1) {
            ctx.strokeStyle = '#ffd166';
            ctx.lineWidth = 2.4;
            ctx.globalAlpha = 0.85;
            ctx.beginPath();
            r.tail.forEach((pt, idx) => {
              if (idx === 0) ctx.moveTo(pt.x, pt.y);
              else ctx.lineTo(pt.x, pt.y);
            });
            ctx.lineTo(r.x, r.y);
            ctx.stroke();
          }

          // Bright rocket head spark
          ctx.globalAlpha = 1;
          ctx.fillStyle = '#fffbeb';
          ctx.shadowColor = r.palette.outer;
          ctx.shadowBlur = 12;
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.8, 0, Math.PI * 2);
          ctx.fill();
          ctx.shadowBlur = 0;

          if (r.y <= r.targetY || r.vy >= -20) {
            spawnFireworkBurst(r.x, r.y, r.palette);
            AudioEngine.playFirework();
            fireworkRockets.splice(i, 1);
          }
        }

        // Update & draw core flashes
        for (let i = fireworkFlashes.length - 1; i >= 0; i--) {
          const f = fireworkFlashes[i];
          f.life -= dt * 2.6;
          if (f.life <= 0) {
            fireworkFlashes.splice(i, 1);
            continue;
          }
          const curR = f.r + (f.maxR - f.r) * (1 - f.life);
          const g = ctx.createRadialGradient(f.x, f.y, 2, f.x, f.y, curR);
          g.addColorStop(0, `rgba(255, 250, 235, ${0.65 * f.life})`);
          g.addColorStop(0.45, `rgba(255, 215, 140, ${0.22 * f.life})`);
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.globalAlpha = 1;
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(f.x, f.y, curR, 0, Math.PI * 2);
          ctx.fill();
        }

        // Update & draw curved multi-segment burst sparks
        const drag = Math.pow(0.962, dt * 60);
        for (let i = fireworkParticles.length - 1; i >= 0; i--) {
          const p = fireworkParticles[i];
          p.tail.push({ x: p.x, y: p.y });
          if (p.tail.length > 5) p.tail.shift();

          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vy += 68 * dt;
          p.vx *= drag;
          p.vy *= drag;
          p.life -= p.decay * dt;
          if (p.life <= 0) {
            fireworkParticles.splice(i, 1);
            continue;
          }

          let alpha = Math.min(1, p.life * 1.25);
          if (p.twinkle) {
            alpha *= 0.4 + 0.6 * Math.abs(Math.sin(globalTime * 18 + p.phase));
          }

          ctx.globalAlpha = alpha;
          ctx.strokeStyle = p.color;
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 11;
          ctx.lineWidth = p.width * Math.max(0.35, p.life);
          ctx.beginPath();
          p.tail.forEach((pt, idx) => {
            if (idx === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          });
          ctx.lineTo(p.x, p.y);
          ctx.stroke();

          // Bright star tip
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(p.x, p.y, Math.max(0.9, p.width * 0.55 * p.life), 0, Math.PI * 2);
          ctx.fill();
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
        const halo = ctx.createRadialGradient(x, y, r * 0.6, x, y, r * 3.4);
        halo.addColorStop(0, `rgba(255, 244, 214, ${0.48 * glowStrength})`);
        halo.addColorStop(0.42, `rgba(170, 215, 255, ${0.17 * glowStrength})`);
        halo.addColorStop(1, 'rgba(4, 9, 26, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(x, y, r * 3.4, 0, Math.PI * 2);
        ctx.fill();

        const disc = ctx.createRadialGradient(x - r * 0.28, y - r * 0.28, r * 0.08, x, y, r);
        disc.addColorStop(0, '#ffffff');
        disc.addColorStop(0.55, '#f6eed9');
        disc.addColorStop(0.88, '#dfd2b5');
        disc.addColorStop(1, '#b8a88a');
        ctx.fillStyle = disc;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();

        // 3D lunar craters with inner rim shading
        [
          { dx: -0.32, dy: -0.18, cr: 0.22 }, { dx: 0.28, dy: 0.25, cr: 0.18 },
          { dx: 0.18, dy: -0.35, cr: 0.12 }, { dx: -0.15, dy: 0.38, cr: 0.14 }
        ].forEach((c) => {
          const cx = x + c.dx * r;
          const cy = y + c.dy * r;
          const cr = c.cr * r;
          const cg = ctx.createRadialGradient(cx + cr * 0.2, cy + cr * 0.2, cr * 0.1, cx, cy, cr);
          cg.addColorStop(0, 'rgba(145, 132, 106, 0.28)');
          cg.addColorStop(1, 'rgba(185, 170, 140, 0.08)');
          ctx.fillStyle = cg;
          ctx.beginPath();
          ctx.arc(cx, cy, cr, 0, Math.PI * 2);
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

          // 3D depth parallax based on flake radius
          const px = s.x + pointer.x * s.r * 11;
          const py = s.y + pointer.y * s.r * 7;
          if (s.r > 2.0) {
            const g = ctx.createRadialGradient(px, py, 0, px, py, s.r * 1.9);
            g.addColorStop(0, `rgba(245, 250, 255, ${s.alpha})`);
            g.addColorStop(1, 'rgba(240, 248, 255, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(px, py, s.r * 1.9, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = `rgba(240, 248, 255, ${s.alpha})`;
            ctx.beginPath();
            ctx.arc(px, py, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      function drawSanta(x, y, scale, facingRight = true, rudolphBlink = false, silhouette = false, speechText = '') {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(facingRight ? scale : -scale, scale);

        // Glowing golden reins
        ctx.strokeStyle = silhouette ? 'rgba(255, 224, 160, 0.55)' : 'rgba(248, 210, 110, 0.85)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-16, -6);
        ctx.quadraticCurveTo(38, -1, 128, -9);
        ctx.stroke();

        // 3D-Shaded Reindeer Team
        [38, 80, 122].forEach((rx, idx) => {
          const bounce = Math.sin(globalTime * 7.5 + idx * 1.1) * 4.2;
          ctx.save();
          ctx.translate(rx, -6 + bounce);
          const legSwing = Math.sin(globalTime * 10 + idx * 1.3) * 5;

          const bodyGrad = silhouette
            ? '#071128'
            : (() => {
              const g = ctx.createRadialGradient(-2, -3, 2, 0, 1, 14);
              g.addColorStop(0, idx === 1 ? '#b87b4b' : '#c88958');
              g.addColorStop(0.65, idx === 1 ? '#7d4c2a' : '#8c5832');
              g.addColorStop(1, '#472814');
              return g;
            })();
          const darkCol = silhouette ? '#071128' : '#4a2915';

          ctx.strokeStyle = darkCol;
          ctx.lineWidth = 2.6;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(-8, 4); ctx.lineTo(-14 - legSwing, 15);
          ctx.moveTo(6, 4); ctx.lineTo(12 + legSwing, 15);
          ctx.stroke();

          // 3D shaded body
          ctx.fillStyle = bodyGrad;
          ctx.beginPath();
          ctx.ellipse(0, 0, 13.5, 7.2, -0.08, 0, Math.PI * 2);
          ctx.fill();

          if (silhouette) {
            ctx.strokeStyle = 'rgba(255, 232, 180, 0.42)';
            ctx.lineWidth = 1;
            ctx.stroke();
          } else {
            // Harness + tiny gold bell
            ctx.strokeStyle = '#c83232';
            ctx.lineWidth = 2.2;
            ctx.beginPath();
            ctx.moveTo(-2, -6); ctx.lineTo(3, 6);
            ctx.stroke();
            ctx.fillStyle = '#fde047';
            ctx.beginPath(); ctx.arc(4, 2, 1.8, 0, Math.PI * 2); ctx.fill();
          }

          ctx.strokeStyle = silhouette ? '#071128' : '#9c6238';
          ctx.lineWidth = 5.4;
          ctx.beginPath();
          ctx.moveTo(8, -2); ctx.lineTo(15, -11);
          ctx.stroke();

          // 3D head
          ctx.fillStyle = bodyGrad;
          ctx.beginPath();
          ctx.ellipse(19, -11, 6.8, 4.4, -0.15, 0, Math.PI * 2);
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
            ctx.shadowBlur = blinkOn ? 22 : 9;
            const noseG = ctx.createRadialGradient(24, -12, 0.5, 25, -11, blinkOn ? 4.2 : 3);
            noseG.addColorStop(0, '#fff5f5');
            noseG.addColorStop(0.5, blinkOn ? '#ff3b3b' : '#ff8c8c');
            noseG.addColorStop(1, '#991b1b');
            ctx.fillStyle = noseG;
            ctx.beginPath();
            ctx.arc(25, -11, blinkOn ? 4.0 : 2.8, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }
          ctx.restore();
        });

        // 3D-Shaded Sleigh & Santa
        ctx.save();
        ctx.translate(-42, 0);

        // Curved 3D gold runners with highlight
        ctx.strokeStyle = silhouette ? 'rgba(255, 224, 160, 0.5)' : '#f2c15a';
        ctx.lineWidth = 3.2;
        ctx.beginPath();
        ctx.moveTo(-28, 15); ctx.lineTo(20, 15);
        ctx.quadraticCurveTo(32, 15, 30, 3);
        ctx.quadraticCurveTo(28, -2, 24, 1);
        ctx.stroke();

        // Gift sack & 3D presents in back of sleigh
        ctx.fillStyle = silhouette ? '#071128' : '#78350f';
        ctx.beginPath();
        ctx.arc(-14, -10, 11.5, 0, Math.PI * 2);
        ctx.fill();
        if (!silhouette) {
          ctx.fillStyle = '#e04f4f'; ctx.fillRect(-19, -22, 8, 8);
          ctx.fillStyle = '#991b1b'; ctx.fillRect(-11, -22, 3, 8);
          ctx.fillStyle = '#2e8b57'; ctx.fillRect(-11, -24, 8, 10);
          ctx.fillStyle = '#fbbf24'; ctx.fillRect(-16, -22, 2, 8);
        }

        // Santa 3D torso
        if (silhouette) {
          ctx.fillStyle = '#071128';
        } else {
          const coatG = ctx.createRadialGradient(0, -9, 2, 2, -6, 12);
          coatG.addColorStop(0, '#ef4444');
          coatG.addColorStop(0.65, '#b91c1c');
          coatG.addColorStop(1, '#6b0f0f');
          ctx.fillStyle = coatG;
        }
        ctx.beginPath();
        ctx.ellipse(2, -6, 9.5, 10.5, 0, 0, Math.PI * 2);
        ctx.fill();
        if (!silhouette) {
          ctx.fillStyle = '#1e1e1e'; ctx.fillRect(-6, -5, 16, 3);
          ctx.fillStyle = '#fde047'; ctx.fillRect(1, -6, 4, 5);
        }

        // Santa 3D head & fluffy beard
        if (silhouette) {
          ctx.fillStyle = '#071128';
        } else {
          const faceG = ctx.createRadialGradient(2, -18, 1, 3, -17, 6);
          faceG.addColorStop(0, '#ffe4cf');
          faceG.addColorStop(1, '#e8ae88');
          ctx.fillStyle = faceG;
        }
        ctx.beginPath();
        ctx.arc(3, -17, 5.8, 0, Math.PI * 2);
        ctx.fill();
        if (!silhouette) {
          ctx.fillStyle = '#fff9f2';
          ctx.beginPath();
          ctx.arc(5, -13, 4.8, 0, Math.PI);
          ctx.fill();
          ctx.fillStyle = '#f87171';
          ctx.beginPath(); ctx.arc(6.5, -16.5, 1.3, 0, Math.PI * 2); ctx.fill();
        }

        // Hat
        ctx.fillStyle = silhouette ? '#071128' : '#c92a2a';
        ctx.beginPath();
        ctx.moveTo(-3, -20); ctx.lineTo(-11, -26); ctx.lineTo(8, -20);
        ctx.closePath();
        ctx.fill();
        if (!silhouette) {
          ctx.fillStyle = '#fff';
          ctx.beginPath(); ctx.roundRect(-3.5, -21.5, 12.5, 3.2, 1.5); ctx.fill();
          ctx.beginPath(); ctx.arc(-11, -26, 2.7, 0, Math.PI * 2); ctx.fill();
        }

        // 3D shaded sleigh hull
        if (silhouette) {
          ctx.fillStyle = '#071128';
        } else {
          const hullG = ctx.createLinearGradient(-24, -10, 22, 8);
          hullG.addColorStop(0, '#b91c1c');
          hullG.addColorStop(0.55, '#8a1c1c');
          hullG.addColorStop(1, '#4a0c0c');
          ctx.fillStyle = hullG;
        }
        ctx.strokeStyle = silhouette ? 'rgba(255, 224, 160, 0.55)' : '#fde047';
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
        // 3D contact shadow under tree
        ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
        ctx.beginPath();
        ctx.ellipse(x, y + 3, w * 0.42, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // 3D cylindrical wooden trunk
        const trunkG = ctx.createLinearGradient(x - w * 0.12, 0, x + w * 0.12, 0);
        trunkG.addColorStop(0, '#361d10');
        trunkG.addColorStop(0.4, '#6b3e22');
        trunkG.addColorStop(1, '#261309');
        ctx.fillStyle = trunkG;
        ctx.fillRect(x - w * 0.12, y - 12, w * 0.24, 15);

        // 4 Volumetric 3D conical pine tiers with curved undersides & garlands
        for (let i = 0; i < 4; i++) {
          const tw = w * (1.02 - i * 0.2);
          const ty = y - 8 - i * (h * 0.22);
          const th = h * 0.36;

          // Under-tier shadow
          ctx.fillStyle = 'rgba(5, 22, 16, 0.55)';
          ctx.beginPath();
          ctx.ellipse(x, ty + 2, tw * 0.46, 6, 0, 0, Math.PI * 2);
          ctx.fill();

          const boughG = ctx.createRadialGradient(x - tw * 0.18, ty - th * 0.45, 4, x, ty - th * 0.2, tw * 0.65);
          boughG.addColorStop(0, '#2e7d5b');
          boughG.addColorStop(0.55, '#19543e');
          boughG.addColorStop(1, '#0b2b20');
          ctx.fillStyle = boughG;

          ctx.beginPath();
          ctx.moveTo(x, ty - th);
          ctx.quadraticCurveTo(x - tw * 0.28, ty - th * 0.35, x - tw / 2, ty);
          ctx.quadraticCurveTo(x, ty + 8, x + tw / 2, ty);
          ctx.quadraticCurveTo(x + tw * 0.28, ty - th * 0.35, x, ty - th);
          ctx.closePath();
          ctx.fill();

          // Draped 3D gold tinsel garland
          ctx.strokeStyle = 'rgba(255, 222, 130, 0.72)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(x - tw * 0.42, ty - 4);
          ctx.quadraticCurveTo(x, ty + 5, x + tw * 0.42, ty - 4);
          ctx.stroke();
        }

        // Glossy 3D spherical baubles with specular shine spots
        const colors = ['#ff5252', '#ffd740', '#40c4ff', '#69f0ae', '#ff80ab'];
        for (let j = 0; j < 11; j++) {
          const ratio = (j + 1) / 12;
          const ly = y - 14 - ratio * (h * 0.74);
          const lx = x + Math.sin(j * 2.4) * (1 - ratio * 0.72) * w * 0.40;
          const wave = treeCascadeMode
            ? Math.max(0.18, Math.sin(globalTime * 7.5 - j * 0.75))
            : (0.65 + 0.35 * Math.sin(globalTime * 3.5 + j));
          const rad = treeCascadeMode ? (2.8 + wave * 1.4) : 3.2;

          ctx.save();
          ctx.shadowColor = colors[j % colors.length];
          ctx.shadowBlur = (treeCascadeMode ? 16 : 9) * wave;
          const orbG = ctx.createRadialGradient(lx - rad * 0.35, ly - rad * 0.35, 0.3, lx, ly, rad);
          orbG.addColorStop(0, '#ffffff');
          orbG.addColorStop(0.45, colors[j % colors.length]);
          orbG.addColorStop(1, '#1e1b4b');
          ctx.fillStyle = orbG;
          ctx.beginPath();
          ctx.arc(lx, ly, rad, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }

        // Radiant 3D Golden Star topper
        const starY = y - h * 0.98;
        ctx.save();
        ctx.translate(x, starY);
        ctx.shadowColor = '#ffe082';
        ctx.shadowBlur = 18;
        ctx.fillStyle = '#fef08a';
        ctx.beginPath();
        for (let k = 0; k < 10; k++) {
          const r = k % 2 === 0 ? 7.5 : 3.2;
          const a = (k / 10) * Math.PI * 2 - Math.PI / 2;
          if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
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

        // Distant 3D atmospheric snowy mountain ridge
        ctx.fillStyle = 'rgba(14, 28, 60, 0.78)';
        ctx.beginPath();
        ctx.moveTo(0, H * 0.78);
        ctx.lineTo(W * 0.14, H * 0.62);
        ctx.lineTo(W * 0.32, H * 0.72);
        ctx.lineTo(W * 0.52, H * 0.59);
        ctx.lineTo(W * 0.74, H * 0.71);
        ctx.lineTo(W * 0.90, H * 0.61);
        ctx.lineTo(W, H * 0.74);
        ctx.lineTo(W, H);
        ctx.lineTo(0, H);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, H * 0.79);
        ctx.quadraticCurveTo(W * 0.25, H * 0.72, W * 0.5, H * 0.78);
        ctx.quadraticCurveTo(W * 0.78, H * 0.83, W, H * 0.75);
        ctx.lineTo(W, H + 60);
        ctx.lineTo(0, H + 60);
        ctx.closePath();
        const hillGrad = ctx.createLinearGradient(0, H * 0.72, 0, H);
        hillGrad.addColorStop(0, '#1a3461');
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
          const sideW = c.w * 0.34;
          const sideLift = c.h * 0.14;

          const glow = ctx.createRadialGradient(c.x, c.y - c.h * 0.35, 10, c.x, c.y - c.h * 0.35, c.w * 1.3);
          glow.addColorStop(0, 'rgba(255, 184, 77, 0.42)');
          glow.addColorStop(1, 'rgba(255, 184, 77, 0)');
          ctx.fillStyle = glow;
          ctx.beginPath(); ctx.arc(c.x, c.y - c.h * 0.35, c.w * 1.3, 0, Math.PI * 2); ctx.fill();

          // 3D front wall
          ctx.fillStyle = c.wall;
          ctx.strokeStyle = c.trim;
          ctx.lineWidth = 1.1;
          ctx.fillRect(left, top, c.w, c.h);
          ctx.strokeRect(left, top, c.w, c.h);

          // 3D angled shaded right side wall
          ctx.fillStyle = 'rgba(15, 10, 12, 0.42)';
          ctx.beginPath();
          ctx.moveTo(left + c.w, top);
          ctx.lineTo(left + c.w + sideW, top - sideLift);
          ctx.lineTo(left + c.w + sideW, top + c.h - sideLift);
          ctx.lineTo(left + c.w, top + c.h);
          ctx.closePath();
          ctx.fillStyle = c.wall;
          ctx.fill();
          ctx.fillStyle = 'rgba(6, 8, 18, 0.38)';
          ctx.fill();

          // 3D chimney + rising smoke
          const chX = left + c.w * 0.72;
          const chY = top - c.h * 0.56;
          ctx.fillStyle = '#5c3c31';
          ctx.fillRect(chX, chY, c.w * 0.14, c.h * 0.44);
          ctx.fillStyle = '#3d251d';
          ctx.fillRect(chX + c.w * 0.14, chY - 2, c.w * 0.06, c.h * 0.44);
          for (let s = 0; s < 4; s++) {
            const off = (globalTime * 20 + s * 13) % 48;
            ctx.fillStyle = `rgba(225, 240, 255, ${0.42 * (1 - off / 48)})`;
            ctx.beginPath();
            ctx.arc(chX + c.w * 0.07 + Math.sin(globalTime * 2.2 + s) * 7, chY - 6 - off, 2.5 + off * 0.09, 0, Math.PI * 2);
            ctx.fill();
          }

          // 3D roof side slope
          const peakX = c.x;
          const peakY = top - c.h * 0.58;
          ctx.beginPath();
          ctx.moveTo(peakX, peakY);
          ctx.lineTo(peakX + sideW, peakY - sideLift);
          ctx.lineTo(left + c.w + sideW + 8, top - sideLift + 3);
          ctx.lineTo(left + c.w + 10, top + 3);
          ctx.closePath();
          ctx.fillStyle = '#1e293b';
          ctx.fill();

          // 3D roof front gable
          ctx.beginPath();
          ctx.moveTo(left - 12, top + 3);
          ctx.lineTo(peakX, peakY);
          ctx.lineTo(left + c.w + 12, top + 3);
          ctx.closePath();
          ctx.fillStyle = c.roof;
          ctx.fill();
          ctx.strokeStyle = '#eef7ff';
          ctx.lineWidth = 4.2;
          ctx.beginPath();
          ctx.moveTo(left - 12, top + 3);
          ctx.lineTo(peakX, peakY);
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
        floorGrad.addColorStop(0, '#3d2113');
        floorGrad.addColorStop(1, '#180c06');
        ctx.fillStyle = floorGrad;
        ctx.fillRect(0, floorY, W, H - floorY);

        // 3D perspective floorboards & baseboard molding
        ctx.fillStyle = '#26130a';
        ctx.fillRect(0, floorY - 5, W, 6);
        ctx.strokeStyle = 'rgba(15, 7, 3, 0.45)';
        ctx.lineWidth = 1.2;
        const vanishX = W * 0.5;
        const vanishY = floorY - H * 0.25;
        for (let i = -8; i <= 8; i++) {
          const bx = W * 0.5 + i * (W * 0.11);
          const tx = vanishX + (bx - vanishX) * ((floorY - vanishY) / (H - vanishY));
          ctx.beginPath();
          ctx.moveTo(tx, floorY);
          ctx.lineTo(bx, H);
          ctx.stroke();
        }
        [0.06, 0.14, 0.24].forEach((off) => {
          ctx.beginPath();
          ctx.moveTo(0, floorY + H * off);
          ctx.lineTo(W, floorY + H * off);
          ctx.stroke();
        });

        const rugX = (giftOpened && W >= 768) ? W * 0.30 : W * 0.5;

        // Background Layer: Wall Art & Floating Bookshelf (softened contrast so center stays focal)
        drawCabinWallArt(floorY);
        if (W >= 820) {
          drawWallBookshelf(W * 0.90, H * 0.28);
        }

        // Frosty Window + Evergreen Garland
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
        drawWindowGarland(winX, winY, winW);

        // Background Furniture Layer (Responsive: gently tucked on desktop, simplified on narrow mobile)
        const fpW = Math.min(W * 0.30, 260);
        const fpH = Math.min(H * 0.40, 285);
        const fpX = (giftOpened && W >= 768) ? W * 0.76 : W * 0.68;
        const fpY = floorY - fpH + 14;

        if (W >= 768) {
          const tableX = giftOpened ? W * 0.44 : W * 0.36;
          drawFestiveHolidayTable(tableX, floorY + 8, Math.min(1, W / 1280));
          drawCozyArmchairAndCocoa(fpX - fpW * 0.74, floorY + 14, Math.min(0.95, W / 1280));
        }

        // Foreground Rug (central focus zone)
        ctx.fillStyle = 'rgba(135, 52, 36, 0.72)';
        ctx.strokeStyle = 'rgba(240, 200, 130, 0.5)';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.ellipse(rugX, floorY + 72, Math.min(W * 0.54, 440) * 0.5, 44, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Indoor Christmas Tree + Decorative Under-Tree Gift Boxes
        const treeX = (giftOpened && W >= 768) ? W * 0.12 : W * 0.24;
        const treeH = Math.min(H * 0.44, 285);
        const treeW = Math.min(W * 0.19, 160);
        treeHitbox = { x: treeX, y: floorY + 18, w: treeW, h: treeH };
        drawDecoratedTree(treeX, floorY + 18, treeH, treeW);
        drawTreeFloorGifts(treeX, floorY + 20, treeW);

        // 3D Stone Fireplace & Mantlepiece + Hanging Wreath
        drawFireplaceWreath(fpX, fpY - 48, Math.min(1, fpW / 240));
        fireplaceHitbox = { x: fpX, y: fpY + fpH * 0.5, w: fpW, h: fpH };

        // 3D side depth of chimney & fireplace
        ctx.fillStyle = '#241d19';
        ctx.beginPath();
        ctx.moveTo(fpX + fpW / 2, fpY);
        ctx.lineTo(fpX + fpW / 2 + 16, fpY + 8);
        ctx.lineTo(fpX + fpW / 2 + 16, fpY + fpH);
        ctx.lineTo(fpX + fpW / 2, fpY + fpH);
        ctx.closePath();
        ctx.fill();

        const fpGrad = ctx.createLinearGradient(fpX - fpW / 2, fpY, fpX + fpW / 2, fpY + fpH);
        fpGrad.addColorStop(0, '#4b3e37');
        fpGrad.addColorStop(1, '#2b221e');
        ctx.fillStyle = fpGrad;
        ctx.fillRect(fpX - fpW / 2, fpY, fpW, fpH);

        // Individual 3D stone courses
        ctx.strokeStyle = 'rgba(20, 12, 10, 0.42)';
        ctx.lineWidth = 1.1;
        for (let row = 0; row < 6; row++) {
          const sy = fpY + 14 + row * (fpH * 0.15);
          ctx.beginPath();
          ctx.moveTo(fpX - fpW / 2, sy);
          ctx.lineTo(fpX + fpW / 2, sy);
          ctx.stroke();
        }

        // 3D wooden mantle shelf with cast shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
        ctx.fillRect(fpX - fpW * 0.55, fpY + 6, fpW * 1.12, 8);
        const mantleG = ctx.createLinearGradient(0, fpY - 14, 0, fpY + 6);
        mantleG.addColorStop(0, '#78482c');
        mantleG.addColorStop(0.5, '#5a3520');
        mantleG.addColorStop(1, '#3b2011');
        ctx.fillStyle = mantleG;
        ctx.beginPath();
        ctx.roundRect(fpX - fpW * 0.58, fpY - 14, fpW * 1.16, 20, 3);
        ctx.fill();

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
        const hearthTop = fpY + fpH - hearthH;
        const hearthG = ctx.createLinearGradient(fpX, hearthTop, fpX, fpY + fpH);
        hearthG.addColorStop(0, '#0c0604');
        hearthG.addColorStop(1, '#261209');
        ctx.fillStyle = hearthG;
        ctx.beginPath();
        ctx.roundRect(fpX - hearthW / 2, hearthTop, hearthW, hearthH, [24, 24, 0, 0]);
        ctx.fill();

        // 3D glowing firewood logs inside hearth
        ctx.fillStyle = '#3b2113';
        ctx.beginPath();
        ctx.roundRect(fpX - 28, fpY + fpH - 16, 56, 9, 4);
        ctx.fill();
        ctx.fillStyle = '#ff6b1a';
        ctx.fillRect(fpX - 18, fpY + fpH - 11, 36, 2.5);

        const stokeMult = 1 + fireStoke * 0.55;
        const flicker = (0.92 + Math.sin(globalTime * 11) * 0.08) * stokeMult;
        const fireGlow = ctx.createRadialGradient(fpX, fpY + fpH - 35, 10, fpX, fpY + fpH - 35, 250 * flicker);
        fireGlow.addColorStop(0, `rgba(255, 175, 75, ${Math.min(0.85, 0.58 + fireStoke * 0.25)})`);
        fireGlow.addColorStop(0.5, 'rgba(255, 110, 35, 0.22)');
        fireGlow.addColorStop(1, 'rgba(255, 110, 35, 0)');
        ctx.fillStyle = fireGlow;
        ctx.beginPath();
        ctx.arc(fpX, fpY + fpH - 35, 250 * flicker, 0, Math.PI * 2);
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
        const emberCount = fireStoke > 0.1 ? 16 : 9;
        for (let i = 0; i < emberCount; i++) {
          const phase = (globalTime * (0.42 + (i % 3) * 0.14 + fireStoke * 0.3) + i * 0.37) % 1;
          const ex = fpX + Math.sin(globalTime * 2.4 + i * 1.9) * (hearthW * 0.26);
          const ey = (fpY + fpH - 22) - phase * (hearthH * 0.92);
          const eAlpha = Math.sin(phase * Math.PI) * 0.9;
          ctx.fillStyle = i % 2 === 0 ? `rgba(255, 168, 60, ${eAlpha})` : `rgba(255, 224, 130, ${eAlpha})`;
          ctx.beginPath();
          ctx.arc(ex, ey, 1.4 + (1 - phase) * 1.6, 0, Math.PI * 2);
          ctx.fill();
        }

        // Two Nutcracker soldiers guarding both sides of the fireplace
        drawNutcracker(fpX - fpW * 0.56, floorY + 12, 0.9, 0);
        drawNutcracker(fpX + fpW * 0.56, floorY + 12, 0.9, Math.PI);

        // Additional 3D Christmas Toys in the cabin
        const drumX = treeX - treeW * 0.54;
        const drumY = floorY + 18;
        drumHitbox = { x: drumX, y: drumY - 12, r: 28 };
        drawToyDrum(drumX, drumY);

        const horseX = (giftOpened && W >= 768) ? W * 0.52 : W * 0.87;
        const horseY = floorY + 34;
        rockingHorseHitbox = { x: horseX, y: horseY - 24, r: 36 };
        drawRockingHorse(horseX, horseY);

        const topX = rugX + Math.min(W * 0.22, 175);
        const topY = floorY + 86;
        topHitbox = { x: topX, y: topY - 12, r: 24 };
        drawSpinningTop(topX, topY);

        // Little 3D toy train gliding along the front floor under the tree
        drawToyTrain(floorY + 28, treeX);

        ctx.restore();
      }

      function drawCabinWallArt(floorY) {
        const frames = W >= 768
          ? [
            { x: W * 0.34, y: H * 0.24, w: 54, h: 40, kind: 'pine' },
            { x: W * 0.45, y: H * 0.20, w: 62, h: 46, kind: 'moon' },
            { x: W * 0.56, y: H * 0.25, w: 48, h: 38, kind: 'wreath' }
          ]
          : [
            { x: W * 0.42, y: H * 0.23, w: 48, h: 36, kind: 'moon' },
            { x: W * 0.58, y: H * 0.25, w: 44, h: 34, kind: 'pine' }
          ];

        ctx.save();
        ctx.globalAlpha = 0.84;
        frames.forEach((f) => {
          ctx.save();
          ctx.translate(f.x, f.y);

          // Cast shadow on cabin wall
          ctx.fillStyle = 'rgba(0, 0, 0, 0.36)';
          ctx.fillRect(-f.w / 2 + 4, -f.h / 2 + 5, f.w, f.h);

          // 3D beveled wood + gold frame
          const frG = ctx.createLinearGradient(-f.w / 2, -f.h / 2, f.w / 2, f.h / 2);
          frG.addColorStop(0, '#8c5a32');
          frG.addColorStop(0.5, '#5e381c');
          frG.addColorStop(1, '#3b210e');
          ctx.fillStyle = frG;
          ctx.fillRect(-f.w / 2, -f.h / 2, f.w, f.h);
          ctx.strokeStyle = 'rgba(245, 208, 130, 0.55)';
          ctx.lineWidth = 1.1;
          ctx.strokeRect(-f.w / 2 + 2, -f.h / 2 + 2, f.w - 4, f.h - 4);

          // Inner cream mat & dark winter canvas
          const pw = f.w - 10, ph = f.h - 10;
          ctx.fillStyle = '#0f1c36';
          ctx.fillRect(-pw / 2, -ph / 2, pw, ph);

          if (f.kind === 'pine') {
            ctx.fillStyle = '#dbeafe';
            ctx.fillRect(-pw / 2, ph * 0.12, pw, ph * 0.38);
            ctx.fillStyle = '#1e5e46';
            ctx.beginPath();
            ctx.moveTo(0, -ph * 0.32);
            ctx.lineTo(-9, ph * 0.18);
            ctx.lineTo(9, ph * 0.18);
            ctx.closePath();
            ctx.fill();
          } else if (f.kind === 'moon') {
            ctx.fillStyle = '#fde68a';
            ctx.beginPath();
            ctx.arc(-pw * 0.18, -ph * 0.16, 4.5, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#1e3a5f';
            ctx.beginPath();
            ctx.moveTo(-pw / 2, ph / 2);
            ctx.lineTo(-4, -2);
            ctx.lineTo(8, ph * 0.16);
            ctx.lineTo(pw * 0.32, -4);
            ctx.lineTo(pw / 2, ph / 2);
            ctx.closePath();
            ctx.fill();
          } else {
            ctx.strokeStyle = '#34d399';
            ctx.lineWidth = 3.2;
            ctx.beginPath();
            ctx.arc(0, 0, 8, 0, Math.PI * 2);
            ctx.stroke();
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(0, -8, 2.2, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        });
        ctx.restore();
      }

      function drawWindowGarland(winX, winY, winW) {
        ctx.save();
        ctx.strokeStyle = '#165239';
        ctx.lineWidth = 8;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(winX - 8, winY + 2);
        ctx.quadraticCurveTo(winX + winW * 0.5, winY + 18, winX + winW + 8, winY + 2);
        ctx.stroke();

        const cols = ['#fde047', '#f87171', '#fef08a', '#38bdf8'];
        for (let i = 0; i <= 6; i++) {
          const t = i / 6;
          const gx = (winX - 4) + (winW + 8) * t;
          const gy = winY + 2 + Math.sin(t * Math.PI) * 10;
          const tw = 0.65 + 0.35 * Math.sin(globalTime * 3.5 + i);
          ctx.fillStyle = cols[i % cols.length];
          ctx.shadowColor = cols[i % cols.length];
          ctx.shadowBlur = 7 * tw;
          ctx.beginPath();
          ctx.arc(gx, gy, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      function drawFireplaceWreath(x, y, scale = 1) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);

        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath(); ctx.arc(3, 4, 24, 0, Math.PI * 2); ctx.fill();

        const wrG = ctx.createRadialGradient(-4, -4, 6, 0, 0, 25);
        wrG.addColorStop(0, '#2b7a53');
        wrG.addColorStop(1, '#113c27');
        ctx.strokeStyle = wrG;
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.arc(0, 0, 18, 0, Math.PI * 2);
        ctx.stroke();

        // Blinking ruby berries
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * Math.PI * 2;
          const bx = Math.cos(a) * 18;
          const by = Math.sin(a) * 18;
          const blink = 0.65 + 0.35 * Math.sin(globalTime * 3.6 + i);
          ctx.fillStyle = i % 2 === 0 ? '#ef4444' : '#fde047';
          ctx.shadowColor = i % 2 === 0 ? '#f87171' : '#fde047';
          ctx.shadowBlur = 6 * blink;
          ctx.beginPath(); ctx.arc(bx, by, 2.2, 0, Math.PI * 2); ctx.fill();
        }
        ctx.shadowBlur = 0;

        // Red velvet bow at bottom of wreath
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(-10, 11); ctx.lineTo(-10, 21); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(0, 16); ctx.lineTo(10, 11); ctx.lineTo(10, 21); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(-2, 18); ctx.lineTo(-7, 29); ctx.lineTo(-2, 27); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(2, 18); ctx.lineTo(7, 29); ctx.lineTo(2, 27); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#ef4444';
        ctx.beginPath(); ctx.arc(0, 16, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      function drawWallBookshelf(x, y) {
        ctx.save();
        ctx.translate(x, y);
        ctx.globalAlpha = 0.85;

        // Cast shadow & 3D wooden shelf
        ctx.fillStyle = 'rgba(0,0,0,0.35)';
        ctx.fillRect(-46, 4, 96, 8);
        const shG = ctx.createLinearGradient(0, -4, 0, 6);
        shG.addColorStop(0, '#7c4928');
        shG.addColorStop(1, '#3b2010');
        ctx.fillStyle = shG;
        ctx.fillRect(-48, -3, 96, 8);

        // Warm-toned books with gold spine bands
        const books = [
          { dx: -40, w: 9, h: 28, c: '#991b1b' },
          { dx: -30, w: 8, h: 24, c: '#166534' },
          { dx: -21, w: 10, h: 30, c: '#b45309' },
          { dx: -10, w: 8, h: 25, c: '#1e3a8a' }
        ];
        books.forEach((b) => {
          ctx.fillStyle = b.c;
          ctx.fillRect(b.dx, -3 - b.h, b.w, b.h);
          ctx.fillStyle = '#fde68a';
          ctx.fillRect(b.dx, -3 - b.h + 5, b.w, 2);
        });

        // Small framed photo on shelf
        ctx.fillStyle = '#5e381c';
        ctx.fillRect(6, -24, 16, 21);
        ctx.fillStyle = '#dbeafe';
        ctx.fillRect(9, -21, 10, 15);

        // Tiny glowing candle on shelf
        ctx.fillStyle = '#fef3c7';
        ctx.fillRect(30, -16, 6, 13);
        const flick = 0.85 + Math.sin(globalTime * 11) * 0.15;
        ctx.fillStyle = '#fbbf24';
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 10 * flick;
        ctx.beginPath(); ctx.arc(33, -19, 2.6 * flick, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      function drawCozyArmchairAndCocoa(x, y, scale = 1) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);

        // Soft floor shadow
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath(); ctx.ellipse(10, 8, 62, 11, 0, 0, Math.PI * 2); ctx.fill();

        // Plush 3D wingback armchair
        const chairG = ctx.createRadialGradient(-10, -45, 8, 0, -35, 58);
        chairG.addColorStop(0, '#991b1b');
        chairG.addColorStop(0.65, '#6b1414');
        chairG.addColorStop(1, '#3b0909');

        // Wooden legs
        ctx.fillStyle = '#3b2010';
        ctx.fillRect(-30, -6, 6, 12);
        ctx.fillRect(20, -6, 6, 12);

        // High back & wings
        ctx.fillStyle = chairG;
        ctx.beginPath();
        ctx.roundRect(-32, -82, 58, 62, [18, 18, 6, 6]);
        ctx.fill();

        // Seat cushion
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath();
        ctx.roundRect(-34, -26, 64, 22, 8);
        ctx.fill();

        // Small golden throw pillow
        ctx.save();
        ctx.translate(-12, -38);
        ctx.rotate(-0.18);
        ctx.fillStyle = '#d97706';
        ctx.beginPath();
        ctx.roundRect(-10, -10, 20, 20, 5);
        ctx.fill();
        ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 1; ctx.strokeRect(-7, -7, 14, 14);
        ctx.restore();

        // Armrests + folded plaid blanket draped over left armrest
        ctx.fillStyle = '#7f1d1d';
        ctx.beginPath();
        ctx.roundRect(-38, -40, 14, 34, 6);
        ctx.roundRect(18, -40, 14, 34, 6);
        ctx.fill();

        // Draped plaid blanket
        ctx.fillStyle = '#14532d';
        ctx.beginPath();
        ctx.roundRect(-41, -41, 16, 28, 4);
        ctx.fill();
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(-41, -32); ctx.lineTo(-25, -32);
        ctx.moveTo(-41, -24); ctx.lineTo(-25, -24);
        ctx.moveTo(-33, -41); ctx.lineTo(-33, -13);
        ctx.stroke();

        // Small side stool + steaming mug of hot cocoa
        const sx = 54;
        ctx.fillStyle = '#4a2813';
        ctx.fillRect(sx - 12, -24, 4, 28);
        ctx.fillRect(sx + 8, -24, 4, 28);
        ctx.fillStyle = '#78482c';
        ctx.beginPath(); ctx.roundRect(sx - 18, -28, 36, 6, 3); ctx.fill();

        // Cocoa mug
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath(); ctx.roundRect(sx - 6, -39, 12, 11, 2); ctx.fill();
        ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(sx + 6, -34, 3.5, -1.5, 1.5); ctx.stroke();

        // Animated rising steam wisps
        for (let i = 0; i < 3; i++) {
          const sp = (globalTime * 0.7 + i * 0.33) % 1;
          const wy = -41 - sp * 20;
          const wx = sx + Math.sin(globalTime * 3 + i * 2) * 3.5;
          ctx.strokeStyle = `rgba(255, 248, 238, ${(1 - sp) * 0.55})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(wx, wy);
          ctx.quadraticCurveTo(wx + 3, wy - 4, wx - 1, wy - 8);
          ctx.stroke();
        }
        ctx.restore();
      }

      function drawFestiveHolidayTable(x, y, scale = 1) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(scale, scale);

        // Floor contact shadow
        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath(); ctx.ellipse(0, 6, 76, 11, 0, 0, Math.PI * 2); ctx.fill();

        // 3D wooden legs
        ctx.fillStyle = '#3b2010';
        ctx.fillRect(-56, -42, 7, 46);
        ctx.fillRect(49, -42, 7, 46);
        ctx.fillStyle = '#29150a';
        ctx.fillRect(-40, -40, 6, 40);
        ctx.fillRect(34, -40, 6, 40);

        // 3D Tabletop
        const topG = ctx.createLinearGradient(0, -52, 0, -40);
        topG.addColorStop(0, '#8c522d');
        topG.addColorStop(1, '#4a2813');
        ctx.fillStyle = topG;
        ctx.beginPath(); ctx.roundRect(-68, -50, 136, 12, 4); ctx.fill();

        // Crimson table runner with delicate gold trim
        ctx.fillStyle = '#991b1b';
        ctx.fillRect(-26, -50, 52, 24);
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 1.2;
        ctx.strokeRect(-24, -49, 48, 22);

        // Pair of brass taper candles with flickering radial glow
        [-38, 38].forEach((cx, idx) => {
          ctx.fillStyle = '#d97706';
          ctx.fillRect(cx - 4, -54, 8, 4);
          ctx.fillStyle = '#fef3c7';
          ctx.fillRect(cx - 2.2, -70, 4.4, 16);
          const flick = 0.88 + Math.sin(globalTime * 11 + idx * 2) * 0.12;
          const cg = ctx.createRadialGradient(cx, -74, 1, cx, -74, 24 * flick);
          cg.addColorStop(0, 'rgba(255, 225, 130, 0.72)');
          cg.addColorStop(1, 'rgba(255, 165, 60, 0)');
          ctx.fillStyle = cg;
          ctx.beginPath(); ctx.arc(cx, -74, 24 * flick, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fffbeb';
          ctx.beginPath(); ctx.ellipse(cx, -74, 2, 4 * flick, 0, 0, Math.PI * 2); ctx.fill();
        });

        // Plate of gingerbread cookies
        ctx.fillStyle = '#e2e8f0';
        ctx.beginPath(); ctx.ellipse(-10, -51, 14, 4, 0, 0, Math.PI * 2); ctx.fill();
        [-15, -10, -5].forEach((kx, i) => {
          ctx.fillStyle = '#b45309';
          ctx.beginPath(); ctx.arc(kx, -53 - (i % 2) * 1.5, 3.2, 0, Math.PI * 2); ctx.fill();
        });

        // Mini bowl of bright mandarins/oranges
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath(); ctx.arc(16, -54, 10, 0, Math.PI); ctx.fill();
        [{ dx: 12, dy: -55 }, { dx: 19, dy: -55 }, { dx: 15, dy: -59 }].forEach((m) => {
          const mg = ctx.createRadialGradient(m.dx - 1, m.dy - 1, 0.5, m.dx, m.dy, 4);
          mg.addColorStop(0, '#fdba74');
          mg.addColorStop(1, '#ea580c');
          ctx.fillStyle = mg;
          ctx.beginPath(); ctx.arc(m.dx, m.dy, 4, 0, Math.PI * 2); ctx.fill();
        });

        // Mini poinsettia / evergreen sprig accent
        ctx.fillStyle = '#166534';
        ctx.beginPath(); ctx.ellipse(0, -51, 6, 2.5, 0.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.beginPath(); ctx.arc(0, -53, 3.2, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fde047';
        ctx.beginPath(); ctx.arc(0, -53, 1.1, 0, Math.PI * 2); ctx.fill();

        ctx.restore();
      }

      function drawTreeFloorGifts(treeX, baseY, treeW) {
        const boxes = [
          { dx: -treeW * 0.24, dy: 4, w: 22, h: 17, c: '#2563eb', rib: '#fde047' },
          { dx: treeW * 0.24, dy: 5, w: 26, h: 19, c: '#dc2626', rib: '#f8fafc' }
        ];
        boxes.forEach((b) => {
          const bx = treeX + b.dx;
          const by = baseY + b.dy;
          ctx.save();
          ctx.fillStyle = 'rgba(0,0,0,0.34)';
          ctx.beginPath(); ctx.ellipse(bx + 2, by + 2, b.w * 0.6, 4, 0, 0, Math.PI * 2); ctx.fill();

          ctx.fillStyle = b.c;
          ctx.fillRect(bx - b.w / 2, by - b.h, b.w, b.h);
          ctx.fillStyle = 'rgba(0,0,0,0.28)';
          ctx.fillRect(bx + b.w / 2 - 4, by - b.h, 4, b.h);
          ctx.fillStyle = b.rib;
          ctx.fillRect(bx - 2, by - b.h, 4, b.h);
          ctx.fillRect(bx - b.w / 2, by - b.h * 0.55, b.w, 3);
          ctx.restore();
        });
      }

      function drawToyDrum(x, y) {
        const bounce = drumBounce > 0 ? Math.abs(Math.sin(globalTime * 28)) * drumBounce * 6 : 0;
        ctx.save();
        ctx.translate(x, y - bounce);

        ctx.fillStyle = 'rgba(0,0,0,0.34)';
        ctx.beginPath(); ctx.ellipse(0, 4 + bounce, 18, 5, 0, 0, Math.PI * 2); ctx.fill();

        const cylG = ctx.createLinearGradient(-15, 0, 15, 0);
        cylG.addColorStop(0, '#991b1b');
        cylG.addColorStop(0.45, '#ef4444');
        cylG.addColorStop(1, '#5c0f14');
        ctx.fillStyle = cylG;
        ctx.fillRect(-15, -24, 30, 24);

        // Gold rims + top drumhead
        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.ellipse(0, 0, 15, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fef3c7';
        ctx.beginPath(); ctx.ellipse(0, -24, 15, 5, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.stroke();

        // Zig-zag cord lacing
        ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(-13, -21); ctx.lineTo(-6, -3); ctx.lineTo(0, -21); ctx.lineTo(6, -3); ctx.lineTo(13, -21);
        ctx.stroke();

        // Drumsticks
        ctx.strokeStyle = '#d97706'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-12, -31); ctx.lineTo(4, -23); ctx.moveTo(12, -31); ctx.lineTo(-4, -23); ctx.stroke();
        ctx.fillStyle = '#fffbeb';
        ctx.beginPath(); ctx.arc(4, -23, 2, 0, Math.PI * 2); ctx.arc(-4, -23, 2, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      function drawRockingHorse(x, y) {
        const rockAmp = 0.09 + horseRockBoost * 0.22;
        const rockAngle = Math.sin(globalTime * (2.6 + horseRockBoost * 6)) * rockAmp;
        ctx.save();
        ctx.translate(x, y);

        ctx.fillStyle = 'rgba(0,0,0,0.32)';
        ctx.beginPath(); ctx.ellipse(0, 5, 32, 6, 0, 0, Math.PI * 2); ctx.fill();

        ctx.rotate(rockAngle);
        // Curved wooden rockers
        ctx.strokeStyle = '#92400e';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-28, -2);
        ctx.quadraticCurveTo(0, 8, 28, -2);
        ctx.stroke();

        // Legs
        ctx.strokeStyle = '#b45309'; ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(-14, -14); ctx.lineTo(-18, 2);
        ctx.moveTo(14, -14); ctx.lineTo(18, 2);
        ctx.stroke();

        // 3D shaded horse body
        const horseG = ctx.createRadialGradient(-4, -22, 3, 0, -18, 22);
        horseG.addColorStop(0, '#f5d0a9');
        horseG.addColorStop(0.65, '#c27c44');
        horseG.addColorStop(1, '#783f1a');
        ctx.fillStyle = horseG;
        ctx.beginPath();
        ctx.ellipse(0, -18, 19, 9, 0, 0, Math.PI * 2);
        ctx.fill();

        // Red saddle
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.ellipse(-1, -24, 8, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();

        // Neck & head
        ctx.fillStyle = horseG;
        ctx.beginPath();
        ctx.moveTo(10, -21); ctx.lineTo(20, -37); ctx.lineTo(28, -32); ctx.lineTo(25, -26); ctx.lineTo(16, -15);
        ctx.closePath();
        ctx.fill();
        // Mane & tail
        ctx.strokeStyle = '#fef3c7'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-19, -18); ctx.quadraticCurveTo(-26, -12, -24, -4); ctx.stroke();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath(); ctx.arc(21, -33, 1.3, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }

      function drawSpinningTop(x, y) {
        const spinSpeed = 4 + topSpinBoost * 18;
        const wobble = Math.sin(globalTime * spinSpeed) * (0.08 + topSpinBoost * 0.14);
        ctx.save();
        ctx.translate(x, y);

        ctx.fillStyle = 'rgba(0,0,0,0.32)';
        ctx.beginPath(); ctx.ellipse(0, 2, 14, 4, 0, 0, Math.PI * 2); ctx.fill();

        ctx.rotate(wobble);
        // 3D conical body
        const topG = ctx.createLinearGradient(-13, -16, 13, -16);
        topG.addColorStop(0, '#1d4ed8');
        topG.addColorStop(0.45, '#60a5fa');
        topG.addColorStop(1, '#1e3a8a');
        ctx.fillStyle = topG;
        ctx.beginPath();
        ctx.moveTo(-13, -16); ctx.lineTo(13, -16); ctx.lineTo(0, 1); ctx.closePath();
        ctx.fill();

        // Spinning gold stripe
        const stripeX = Math.sin(globalTime * spinSpeed) * 9;
        ctx.strokeStyle = '#fde047'; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(stripeX, -16); ctx.lineTo(0, 0); ctx.stroke();

        ctx.fillStyle = '#fbbf24';
        ctx.beginPath(); ctx.ellipse(0, -16, 13, 4, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#dc2626';
        ctx.fillRect(-2, -23, 4, 7);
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
        const speedMult = 0.22 + trainBoost * 0.45;
        const raw = (globalTime * speedMult) % 2;
        const dir = raw < 1 ? 1 : -1;
        const progress = raw < 1 ? raw : 2 - raw;
        const eased = easeInOutCubic(progress);
        const tx = centerX - span * 0.5 + span * eased;
        trainHitbox = { x: tx, y: trackY - 10, r: 42 };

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
        const puffCount = trainBoost > 0.1 ? 7 : 4;
        for (let i = 0; i < puffCount; i++) {
          const sp = (globalTime * (1.6 + trainBoost * 2.2) + i * (1 / puffCount)) % 1;
          const sx = 12 - sp * 24;
          const sy = -22 - sp * 22;
          ctx.fillStyle = `rgba(255, 248, 232, ${(1 - sp) * 0.72})`;
          ctx.beginPath();
          ctx.arc(sx, sy, 2 + sp * 3.8, 0, Math.PI * 2);
          ctx.fill();
        }

        // Trailing gift carriage (3D shaded)
        const carG = ctx.createLinearGradient(-36, -13, -36, 0);
        carG.addColorStop(0, '#22c55e');
        carG.addColorStop(1, '#14532d');
        ctx.fillStyle = carG;
        ctx.beginPath();
        ctx.roundRect(-36, -13, 22, 13, 2);
        ctx.fill();
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(-36, -7, 22, 2);
        // Coupling
        ctx.strokeStyle = '#94a3b8';
        ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(-14, -4); ctx.lineTo(-10, -4); ctx.stroke();

        // 3D Shaded Locomotive boiler
        const boilerG = ctx.createLinearGradient(-10, -16, -10, 0);
        boilerG.addColorStop(0, '#ef4444');
        boilerG.addColorStop(0.45, '#dc2626');
        boilerG.addColorStop(1, '#7f1d1d');
        ctx.fillStyle = boilerG;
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

        // 3D contact shadow on the rug
        ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
        ctx.beginPath();
        ctx.ellipse(10, 4, 64, 14, 0, 0, Math.PI * 2);
        ctx.fill();

        const aura = ctx.createRadialGradient(0, -10, 12, 0, -10, 110);
        aura.addColorStop(0, 'rgba(255, 200, 110, 0.58)');
        aura.addColorStop(1, 'rgba(255, 184, 77, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath(); ctx.arc(0, -10, 110, 0, Math.PI * 2); ctx.fill();

        const bw = 96, bh = 72, depthX = 20, depthY = 12;

        // 3D angled right side face
        ctx.fillStyle = '#681414';
        ctx.beginPath();
        ctx.moveTo(bw / 2, -bh);
        ctx.lineTo(bw / 2 + depthX, -bh - depthY);
        ctx.lineTo(bw / 2 + depthX, -depthY);
        ctx.lineTo(bw / 2, 0);
        ctx.closePath();
        ctx.fill();
        // Side ribbon
        ctx.fillStyle = '#b4781f';
        ctx.beginPath();
        ctx.moveTo(bw / 2, -bh * 0.5 - 6);
        ctx.lineTo(bw / 2 + depthX, -bh * 0.5 - depthY - 6);
        ctx.lineTo(bw / 2 + depthX, -bh * 0.5 - depthY + 6);
        ctx.lineTo(bw / 2, -bh * 0.5 + 6);
        ctx.closePath();
        ctx.fill();

        // 3D front face
        const boxGrad = ctx.createLinearGradient(-bw / 2, -bh, bw / 2, 0);
        boxGrad.addColorStop(0, '#d64545');
        boxGrad.addColorStop(0.55, '#ad2929');
        boxGrad.addColorStop(1, '#7a1919');
        ctx.fillStyle = boxGrad;
        ctx.strokeStyle = 'rgba(255, 224, 160, 0.8)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(-bw / 2, -bh, bw, bh, [4, 2, 4, 6]); ctx.fill(); ctx.stroke();

        // 3D front ribbon with metallic sheen
        const ribGrad = ctx.createLinearGradient(-10, 0, 10, 0);
        ribGrad.addColorStop(0, '#d49a35');
        ribGrad.addColorStop(0.45, '#fde68a');
        ribGrad.addColorStop(1, '#b87d24');
        ctx.fillStyle = ribGrad;
        ctx.fillRect(-10, -bh, 20, bh);

        // 3D Lid (front + top bevel + right side)
        ctx.save();
        ctx.translate(-bw / 2, -bh);
        ctx.rotate(-openAmount * 1.45);
        ctx.translate(bw / 2, -openAmount * 36);

        // Lid top surface
        ctx.fillStyle = '#e85d5d';
        ctx.beginPath();
        ctx.moveTo(-bw / 2 - 5, -18);
        ctx.lineTo(-bw / 2 - 5 + depthX, -18 - depthY);
        ctx.lineTo(bw / 2 + 5 + depthX, -18 - depthY);
        ctx.lineTo(bw / 2 + 5, -18);
        ctx.closePath();
        ctx.fill();
        // Lid right side
        ctx.fillStyle = '#781818';
        ctx.beginPath();
        ctx.moveTo(bw / 2 + 5, -18);
        ctx.lineTo(bw / 2 + 5 + depthX, -18 - depthY);
        ctx.lineTo(bw / 2 + 5 + depthX, 4 - depthY);
        ctx.lineTo(bw / 2 + 5, 4);
        ctx.closePath();
        ctx.fill();
        // Lid front
        ctx.fillStyle = '#d64545';
        ctx.strokeStyle = 'rgba(255, 224, 160, 0.85)';
        ctx.beginPath(); ctx.roundRect(-bw / 2 - 5, -18, bw + 10, 22, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#f3c66b'; ctx.fillRect(-11, -18, 22, 22);
        // 3D Bow loops
        ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 4.2;
        ctx.beginPath();
        ctx.ellipse(-12, -25, 14, 8, -0.35, 0, Math.PI * 2);
        ctx.ellipse(18, -25, 14, 8, 0.35, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath(); ctx.arc(3, -24, 5, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        ctx.restore();
      }

      function drawTeddyBear(x, y, progress) {
        if (progress <= 0.05) return;
        const ease = easeOutCubic(progress);
        const restOffsetX = W >= 768 ? -145 : -118;
        const hopY = Math.sin(ease * Math.PI) * 58 + Math.abs(Math.sin(globalTime * 14)) * teddyHop * 26;
        const bx = x + restOffsetX * ease;
        const by = y - 22 - hopY;
        teddyHitbox = { x: bx, y: by, r: 46 };

        ctx.save();
        ctx.translate(bx, by);
        ctx.scale(ease * 0.94, ease * 0.94);
        ctx.rotate(Math.sin(globalTime * 2) * 0.035 + Math.sin(globalTime * 14) * teddyHop * 0.14);

        // 3D contact shadow on the rug
        ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
        ctx.beginPath();
        ctx.ellipse(0, 42 + Math.abs(Math.sin(globalTime * 14)) * teddyHop * 26, 32, 8.5, 0, 0, Math.PI * 2);
        ctx.fill();

        const furGrad = (cx, cy, r) => {
          const g = ctx.createRadialGradient(cx - r * 0.3, cy - r * 0.3, r * 0.1, cx, cy, r);
          g.addColorStop(0, '#ecc39b');
          g.addColorStop(0.55, '#c89262');
          g.addColorStop(1, '#7c4e2a');
          return g;
        };
        const furLight = '#f0d2b0';

        // 3D plush sitting legs
        ctx.fillStyle = furGrad(-18, 34, 14);
        ctx.beginPath(); ctx.ellipse(-18, 34, 13, 10, 0.25, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furGrad(18, 34, 14);
        ctx.beginPath(); ctx.ellipse(18, 34, 13, 10, -0.25, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furLight;
        ctx.beginPath();
        ctx.ellipse(-19, 34, 7, 5, 0.25, 0, Math.PI * 2);
        ctx.ellipse(19, 34, 7, 5, -0.25, 0, Math.PI * 2);
        ctx.fill();

        // 3D ears
        ctx.fillStyle = furGrad(-21, -25, 11);
        ctx.beginPath(); ctx.arc(-21, -25, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furGrad(21, -25, 11);
        ctx.beginPath(); ctx.arc(21, -25, 11, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furLight;
        ctx.beginPath(); ctx.arc(-21, -25, 6, 0, Math.PI * 2); ctx.arc(21, -25, 6, 0, Math.PI * 2); ctx.fill();

        // 3D torso + plush tummy
        ctx.fillStyle = furGrad(0, 24, 26);
        ctx.beginPath(); ctx.ellipse(0, 24, 25, 23, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furLight;
        ctx.beginPath(); ctx.ellipse(0, 26, 14, 14, 0, 0, Math.PI * 2); ctx.fill();

        // 3D head + snout
        ctx.fillStyle = furGrad(0, -6, 27);
        ctx.beginPath(); ctx.arc(0, -6, 26, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furLight;
        ctx.beginPath(); ctx.ellipse(0, 2, 12, 9, 0, 0, Math.PI * 2); ctx.fill();

        // Rosy cheeks
        ctx.fillStyle = 'rgba(255, 130, 150, 0.48)';
        ctx.beginPath();
        ctx.ellipse(-13.5, 1, 4.8, 3.2, 0, 0, Math.PI * 2);
        ctx.ellipse(13.5, 1, 4.8, 3.2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Glossy 3D black eyes with dual catchlights
        [-8.5, 8.5].forEach((ex) => {
          ctx.fillStyle = '#140c08';
          ctx.beginPath(); ctx.arc(ex, -10, 3.6, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#ffffff';
          ctx.beginPath(); ctx.arc(ex - 1.1, -11.3, 1.25, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(ex + 1.0, -9.0, 0.6, 0, Math.PI * 2); ctx.fill();
        });

        ctx.fillStyle = '#24160e';
        ctx.beginPath(); ctx.ellipse(0, -1, 4.5, 3.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#3b2417'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.arc(0, 3, 4.5, 0.2, Math.PI - 0.2); ctx.stroke();

        // 3D bow tie
        ctx.fillStyle = '#b91c1c';
        ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(-10, 9); ctx.lineTo(-10, 19); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(10, 9); ctx.lineTo(10, 19); ctx.closePath(); ctx.fill();
        ctx.fillStyle = '#f87171';
        ctx.beginPath(); ctx.arc(0, 14, 3.2, 0, Math.PI * 2); ctx.fill();

        // 3D waving arms
        ctx.fillStyle = furGrad(-26, 20, 13);
        ctx.beginPath(); ctx.ellipse(-26, 20, 9, 13, 0.45 + teddyHop * 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = furGrad(26, 20, 13);
        ctx.beginPath(); ctx.ellipse(26, 20, 9, 13, -0.45 - teddyHop * 0.4, 0, Math.PI * 2); ctx.fill();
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

      function drawPointCloudLayer(pts, progress, offsetX, offsetY, scaleFactor, twinkleSpeed = 3.2, zBase = 0) {
        if (!pts || progress <= 0.01) return;
        const count = Math.floor(pts.length * Math.min(1, progress));
        const rotY = pointer.x * 0.22 + Math.sin(globalTime * 0.85) * 0.06;
        const rotX = -pointer.y * 0.14;
        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        for (let i = 0; i < count; i++) {
          const pt = pts[i];
          const lz = zBase + Math.sin(pt.tw) * 10;
          const x1 = pt.x * cosY - lz * sinY;
          const z1 = pt.x * sinY + lz * cosY;
          const y2 = (pt.y + 120) * cosX - z1 * sinX - 120;
          const z2 = (pt.y + 120) * sinX + z1 * cosX;
          const persp = 480 / (480 - z2);

          const tw = pt.tw ? (0.82 + 0.18 * Math.sin(globalTime * twinkleSpeed + pt.tw)) : 1;
          ctx.globalAlpha = pt.a * tw * Math.min(1, progress * 1.35);
          ctx.fillStyle = pt.c;
          const sz = pt.s * scaleFactor * persp;
          ctx.fillRect(x1 * persp * scaleFactor + offsetX - sz * 0.5, y2 * persp * scaleFactor + offsetY - sz * 0.5, sz, sz);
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
        drawPointCloudLayer(bouquetCloud.stems, stemP, pxTilt * 0.15, pyTilt * 0.15, 1, 2.2, -10);

        // 2. Back / Top Center-Right: Sunflower
        drawPointCloudLayer(bouquetCloud.sunflower, backP, pxTilt * 0.35, pyTilt * 0.35, 1, 3.0, -34);

        // 3. Back / Top Left: Red Spider Lily + arching golden-tipped filaments
        drawPointCloudLayer(bouquetCloud.spider, backP, pxTilt * 0.4, pyTilt * 0.4, 1, 3.4, -26);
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
        drawPointCloudLayer(bouquetCloud.hydrangea, midP, pxTilt * 0.65, pyTilt * 0.65, 1, 3.6, 6);

        // 5. Center Focal Point: Magenta-Pink Stargazer Lily + 6 curving stamens
        drawPointCloudLayer(bouquetCloud.lily, midP, pxTilt * 0.85, pyTilt * 0.85, 1, 3.5, 22);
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
        drawPointCloudLayer(bouquetCloud.crimsonRose, frontP, pxTilt * 1.05, pyTilt * 1.05, 1, 3.8, 38);

        // 7. Front / Bottom Right: Dusty Pink / Rose-Mauve Rose
        drawPointCloudLayer(bouquetCloud.dustyRose, frontP, pxTilt * 1.05, pyTilt * 1.05, 1, 3.8, 42);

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
        teddyHop = Math.max(0, teddyHop - dt * 1.6);
        fireStoke = Math.max(0, fireStoke - dt * 0.55);
        trainBoost = Math.max(0, trainBoost - dt * 0.45);
        horseRockBoost = Math.max(0, horseRockBoost - dt * 0.55);
        drumBounce = Math.max(0, drumBounce - dt * 1.8);
        topSpinBoost = Math.max(0, topSpinBoost - dt * 0.45);

        pointer.x += (pointer.targetX - pointer.x) * dt * 3;
        pointer.y += (pointer.targetY - pointer.y) * dt * 3;

        const moonX = W * 0.5 + pointer.x * 8;
        const moonY = H * 0.36 + pointer.y * 6;
        const moonR = Math.min(W, H) * 0.135;

        // Smooth 3D cinematic zoom-in transition on each scene
        const transEase = easeOutCubic(transitionAlpha);
        const camZoom = 1 + (1 - transEase) * 0.055;
        ctx.save();
        ctx.translate(W * 0.5, H * 0.5);
        ctx.scale(camZoom, camZoom);
        ctx.translate(-W * 0.5, -H * 0.5);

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

              leftGlobeShake = Math.max(0, leftGlobeShake - dt * 1.15);
              rightGlobeShake = Math.max(0, rightGlobeShake - dt * 1.15);

              drawPointCloudSnowGlobes(bouquetProgress, curScale);
              drawFiveFlowerBouquet(bx, by, bouquetProgress, curScale);
              updateAndDrawBouquetPollen(dt, bx, by, curScale, bouquetProgress);

              if (bouquetProgress >= 0.70 && ui.snapshotBtn && ui.snapshotBtn.classList.contains('ui-hidden')) {
                updateUIForScene(5);
              }
              if (bouquetProgress >= 0.88 && ui.scene5BouquetNext.classList.contains('ui-hidden')) {
                updateUIForScene(5);
              }
            }
          }
          updateAndDrawFloatingHearts(dt);
          updateAndDrawParticles(dt);
        } else if (scene === 6) {
          drawNightSky(0);
          drawAurora(1.05, 0);
          updateAndDrawShootingStars(dt, true);
          // Moon repositioned upper-center-left so tree, moon & greeting text never overlap
          drawMoon(W * 0.42, H * 0.19, moonR * 0.68, 1.0);
          updateAndDrawSkyLanterns(dt);
          drawSnow(dt, 0.95);
          drawScene6ParticleTree(dt);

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

          // Continuous huge colorful rockets shooting up while Santa flies back to the moon
          if (sceneTime >= nextAutoFireworkTime) {
            const isFlight = p < 1;
            nextAutoFireworkTime = sceneTime + (isFlight ? (0.75 + Math.random() * 0.55) : (2.1 + Math.random() * 1.1));
            const startX = W * (0.28 + Math.random() * 0.52);
            const targetX = W * (0.22 + Math.random() * 0.58);
            const targetY = H * (0.14 + Math.random() * 0.30);
            launchFireworkRocket(startX, targetX, targetY);
          }

          if (!finaleFireworksPlayed && sceneTime >= 6.1) {
            finaleFireworksPlayed = true;
            const burstX = Math.max(85, Math.min(W - 85, sx + 70 * sScale));
            const burstY = Math.max(H * 0.14, sy - 34);
            launchFireworkRocket(burstX - 40, burstX, burstY);
            launchFireworkRocket(burstX + W * 0.10, Math.min(W - 85, burstX + W * 0.18), Math.max(H * 0.12, burstY - H * 0.08));
          }

          updateAndDrawParticles(dt);
          updateAndDrawFireworks(dt);

          // Cozy frost-rimmed window frame + frost crystal corners + warm sill candle
          const frameThick = Math.min(W, H) * 0.045;
          drawWindowFrostCorners(frameThick);
          ctx.save();
          ctx.strokeStyle = 'rgba(26, 16, 11, 0.88)';
          ctx.lineWidth = frameThick;
          ctx.strokeRect(0, 0, W, H);
          ctx.restore();
          drawWindowSillCandle(frameThick);

          if (sceneTime > 0.7 && ui.scene6.classList.contains('ui-hidden')) {
            updateUIForScene(6);
          }
        }

        ctx.restore(); // End 3D cinematic zoom transform

        // Soft dreamy radial veil during scene transition
        if (transitionAlpha < 0.99) {
          ctx.save();
          ctx.fillStyle = `rgba(5, 10, 26, ${(1 - transEase) * 0.42})`;
          ctx.fillRect(0, 0, W, H);
          ctx.restore();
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
      function spawnSkyLantern(x, y) {
        if (skyLanterns.length > 18) skyLanterns.shift();
        skyLanterns.push({
          x, y,
          vy: -28 - Math.random() * 18,
          vx: (Math.random() - 0.5) * 14,
          scale: 0.75 + Math.random() * 0.45,
          phase: Math.random() * 6.28,
          life: 1
        });
      }

      function updateAndDrawSkyLanterns(dt) {
        if (skyLanterns.length === 0) return;
        ctx.save();
        for (let i = skyLanterns.length - 1; i >= 0; i--) {
          const l = skyLanterns[i];
          l.x += (l.vx + Math.sin(globalTime * 1.6 + l.phase) * 9) * dt;
          l.y += l.vy * dt;
          l.scale = Math.max(0.25, l.scale - dt * 0.032);
          if (l.y < -40) {
            skyLanterns.splice(i, 1);
            continue;
          }
          const alpha = Math.min(1, l.y / (H * 0.18));
          const flick = 0.88 + Math.sin(globalTime * 12 + l.phase) * 0.12;
          ctx.save();
          ctx.translate(l.x, l.y);
          ctx.scale(l.scale, l.scale);
          ctx.globalAlpha = alpha;

          const halo = ctx.createRadialGradient(0, 0, 2, 0, 0, 34 * flick);
          halo.addColorStop(0, 'rgba(255, 220, 130, 0.55)');
          halo.addColorStop(0.5, 'rgba(255, 145, 55, 0.18)');
          halo.addColorStop(1, 'rgba(255, 120, 30, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(0, 0, 34 * flick, 0, Math.PI * 2);
          ctx.fill();

          // Lantern paper body
          const bodyGrad = ctx.createLinearGradient(0, -14, 0, 10);
          bodyGrad.addColorStop(0, '#ff8a3d');
          bodyGrad.addColorStop(0.65, '#ffbe55');
          bodyGrad.addColorStop(1, '#fff3b0');
          ctx.fillStyle = bodyGrad;
          ctx.beginPath();
          ctx.moveTo(-9, -12);
          ctx.quadraticCurveTo(0, -16, 9, -12);
          ctx.lineTo(6.5, 10);
          ctx.lineTo(-6.5, 10);
          ctx.closePath();
          ctx.fill();

          // Inner flame dot
          ctx.fillStyle = '#fffbeb';
          ctx.beginPath();
          ctx.arc(0, 7, 2.2 * flick, 0, Math.PI * 2);
          ctx.fill();

          ctx.restore();
        }
        ctx.restore();
      }

      function spawnFloatingHeart(x, y) {
        for (let i = 0; i < 6; i++) {
          floatingHearts.push({
            x: x + (Math.random() - 0.5) * 26,
            y: y - 10 + (Math.random() - 0.5) * 14,
            vx: (Math.random() - 0.5) * 26,
            vy: -36 - Math.random() * 28,
            size: 6 + Math.random() * 5,
            life: 1,
            color: i % 2 === 0 ? '#ff7eb3' : '#fde047'
          });
        }
      }

      function updateAndDrawFloatingHearts(dt) {
        if (floatingHearts.length === 0) return;
        ctx.save();
        for (let i = floatingHearts.length - 1; i >= 0; i--) {
          const h = floatingHearts[i];
          h.x += h.vx * dt;
          h.y += h.vy * dt;
          h.life -= dt * 0.72;
          if (h.life <= 0) {
            floatingHearts.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = Math.max(0, h.life);
          ctx.fillStyle = h.color;
          ctx.font = `${Math.round(h.size * 1.8)}px sans-serif`;
          ctx.fillText(h.color === '#fde047' ? '★' : '♥', h.x, h.y);
        }
        ctx.restore();
      }

      // Swipe-to-Launch Shooting Stars in sky scenes
      canvas.addEventListener('pointerdown', (e) => {
        swipeStart = { x: e.clientX, y: e.clientY, t: performance.now() };
      });
      canvas.addEventListener('pointerup', (e) => {
        if (!swipeStart) return;
        const dx = e.clientX - swipeStart.x;
        const dy = e.clientY - swipeStart.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 48 && scene !== 5) {
          const spd = 480 + Math.min(350, dist * 1.8);
          shootingStars.push({
            x: swipeStart.x,
            y: swipeStart.y,
            vx: (dx / dist) * spd,
            vy: (dy / dist) * spd,
            len: 120,
            life: 1,
            decay: 0.75
          });
          AudioEngine.playCrystalChime();
        }
        swipeStart = null;
      });

      canvas.addEventListener('click', (e) => {
        if (scene === 5 && giftLanded && !giftOpened) {
          if (Math.hypot(e.clientX - giftHitbox.x, e.clientY - (giftHitbox.y - 30)) < giftHitbox.r * 1.25) {
            openGift();
            return;
          }
        }
        if (scene === 5 && !bouquetRevealed) {
          // Click Teddy Bear
          if (giftOpened && Math.hypot(e.clientX - teddyHitbox.x, e.clientY - teddyHitbox.y) < teddyHitbox.r) {
            teddyHop = 1.0;
            spawnFloatingHeart(teddyHitbox.x, teddyHitbox.y - 25);
            AudioEngine.playCrystalChime();
            return;
          }
          // Click Toy Train
          if (Math.hypot(e.clientX - trainHitbox.x, e.clientY - trainHitbox.y) < trainHitbox.r) {
            trainBoost = 1.0;
            AudioEngine.playTrainWhistle();
            spawnPointerSparkle(e.clientX, e.clientY, true);
            return;
          }
          // Click Fireplace
          if (Math.abs(e.clientX - fireplaceHitbox.x) < fireplaceHitbox.w * 0.45 &&
              Math.abs(e.clientY - fireplaceHitbox.y) < fireplaceHitbox.h * 0.5) {
            fireStoke = 1.0;
            AudioEngine.playSparkleBurst();
            spawnPointerSparkle(e.clientX, e.clientY, true);
            return;
          }
          // Click Toy Drum
          if (Math.hypot(e.clientX - drumHitbox.x, e.clientY - drumHitbox.y) < drumHitbox.r) {
            drumBounce = 1.0;
            AudioEngine.playDrumTap();
            spawnPointerSparkle(e.clientX, e.clientY, true);
            return;
          }
          // Click Rocking Horse
          if (Math.hypot(e.clientX - rockingHorseHitbox.x, e.clientY - rockingHorseHitbox.y) < rockingHorseHitbox.r) {
            horseRockBoost = 1.0;
            AudioEngine.playCrystalChime();
            spawnPointerSparkle(e.clientX, e.clientY, true);
            return;
          }
          // Click Spinning Top
          if (Math.hypot(e.clientX - topHitbox.x, e.clientY - topHitbox.y) < topHitbox.r) {
            topSpinBoost = 1.0;
            AudioEngine.playCrystalChime();
            spawnPointerSparkle(e.clientX, e.clientY, true);
            return;
          }
          // Click indoor Christmas tree to toggle cascading lights
          if (Math.abs(e.clientX - treeHitbox.x) < treeHitbox.w * 0.55 &&
              e.clientY <= treeHitbox.y && e.clientY >= treeHitbox.y - treeHitbox.h) {
            treeCascadeMode = !treeCascadeMode;
            AudioEngine.playCrystalChime();
            spawnPointerSparkle(e.clientX, e.clientY, true);
            return;
          }
        }
        if (scene === 5 && bouquetRevealed && bouquetProgress > 0.35) {
          if (Math.hypot(e.clientX - leftGlobeHitbox.x, e.clientY - leftGlobeHitbox.y) < leftGlobeHitbox.r) {
            leftGlobeShake = 1.0;
            AudioEngine.playCrystalChime();
            spawnPointerSparkle(e.clientX, e.clientY, true);
            return;
          }
          if (Math.hypot(e.clientX - rightGlobeHitbox.x, e.clientY - rightGlobeHitbox.y) < rightGlobeHitbox.r) {
            rightGlobeShake = 1.0;
            AudioEngine.playCrystalChime();
            spawnPointerSparkle(e.clientX, e.clientY, true);
            return;
          }
        }
        if (scene === 6) {
          if (Math.hypot(e.clientX - scene6TreeHitbox.x, e.clientY - scene6TreeHitbox.y) < scene6TreeHitbox.r) {
            AudioEngine.playTreeMagicRise();
            spawnPointerSparkle(e.clientX, e.clientY, true);
            spawnStardust(scene6TreeHitbox.x, scene6TreeHitbox.y, 12, 'gold');
            return;
          }
          lanternTapCount++;
          spawnSkyLantern(e.clientX, e.clientY);
          AudioEngine.playCrystalChime();
          launchFireworkRocket(e.clientX + (Math.random() - 0.5) * 60, e.clientX, Math.min(H * 0.52, e.clientY));
        }
      });
      if (ui.snapshotBtn) {
        ui.snapshotBtn.addEventListener('click', () => {
          try {
            const link = document.createElement('a');
            link.download = 'merry-christmas-postcard.png';
            link.href = canvas.toDataURL('image/png');
            link.click();
          } catch (_) {}
        });
      }
      document.getElementById('viewBouquetBtn').addEventListener('click', revealBouquet);
      document.getElementById('lookWindowBtn').addEventListener('click', () => goToScene(6));
      document.getElementById('replayBtn').addEventListener('click', () => goToScene(1));
      window.addEventListener('keydown', (e) => {
        if (e.key === 'm' || e.key === 'M') {
          document.getElementById('audioToggle').click();
        }
      });

      resizeCanvas();
      initPointCloudSnowGlobes();
      initScene6ParticleTree();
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
