/* WD Dijital Menü – TV ekranı · Web Danışmanı · webdanismani.com */
(function () {
	'use strict';

	var root = document.body;
	var wrap = document.querySelector('[data-menu]');
	var api = root.getAttribute('data-api');
	var CACHE = 'wdmenu-' + (root.getAttribute('data-key') || '');
	var APP = root.getAttribute('data-app') || '';
	var state = null;
	var skew = 0, tzOffset = 10800, lastOk = Date.now();
	var page = 0, pages = 1, pageTimer = null;
	var slide = -1, slideTimer = null, activePromos = [];
	var pollTimer = null;

	function esc(s) {
		return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
			return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
		});
	}
	function $(s) { return wrap.querySelector(s); }

	/* ---------- Simgeler ---------- */
	var CAT = {
		breakfast: '<circle cx="11" cy="13" r="7"/><circle cx="11" cy="13" r="2.6" fill="currentColor"/><path d="M18 13h4"/>',
		coffee: '<path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1.3 1 1.7 1 3M12 3.5c0 1.3 1 1.7 1 3"/>',
		tea: '<path d="M8 5h8l-1.2 4.5a4 4 0 0 0 0 2L16 16a3 3 0 0 1-3 4h-2a3 3 0 0 1-3-4l1.2-4.5a4 4 0 0 0 0-2Z"/><path d="M6 21h12"/>',
		drink: '<path d="M6 7h12l-1.5 13h-9Z"/><path d="M14 7l2-4h3"/><path d="M7 11h10"/>',
		dessert: '<path d="M3.5 18h17v-5.5L12 7l-8.5 5.5Z"/><path d="M3.5 13.5h17M12 4v3"/>',
		grill: '<path d="M4 20 20 4"/><rect x="8" y="8.5" width="4" height="4" rx="1" transform="rotate(45 10 10.5)"/><rect x="12.5" y="4" width="4" height="4" rx="1" transform="rotate(45 14.5 6)"/><circle cx="7" cy="15" r="2"/>',
		burger: '<path d="M4 11a8 6 0 0 1 16 0Z"/><path d="M3.5 14h17M5 17h14a1.5 1.5 0 0 1-1.5 2.5h-11A1.5 1.5 0 0 1 5 17Z"/>',
		pizza: '<path d="M12 21 3.5 6.5a17 17 0 0 1 17 0Z"/><path d="M5 9a14 14 0 0 1 14 0"/><circle cx="11" cy="12" r="1" fill="currentColor"/><circle cx="13.5" cy="15.5" r="1" fill="currentColor"/>',
		salad: '<path d="M3 12h18a9 9 0 0 1-18 0Z"/><path d="M8 12c0-3 2-5 4-5M12 12c0-2.5 1.5-5 4.5-5.5M14 7.5C13 5 10.5 4 9 4.5"/>',
		soup: '<path d="M3 11h18a9 9 0 0 1-18 0Z"/><path d="M8 7c0-1.5 1-2 1-3.5M12 7c0-1.5 1-2 1-3.5M16 7c0-1.5 1-2 1-3.5"/>',
		fish: '<path d="M3 12c3-5 9-6 13-3l4-3v12l-4-3c-4 3-10 2-13-3Z"/><circle cx="8" cy="11" r=".9" fill="currentColor"/>',
		pasta: '<path d="M3 12h18a9 9 0 0 1-18 0Z"/><path d="M7 12c1-3 3-3 4 0s3 3 4 0M9 4l2 8M15 4l-2 8"/>'
	};
	function catIcon(name) {
		if (!CAT[name]) return '';
		return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + CAT[name] + '</svg>';
	}
	var BADGE = {
		yeni: ['Yeni', ''],
		sef: ['Şefin önerisi', '<path d="M7 14a4 4 0 1 1 1.5-7.7A4.5 4.5 0 0 1 16 6.3 4 4 0 1 1 17 14v5H7Z"/>'],
		acili: ['Acı', '<path d="M14 6c2-1 4 0 4 0-1 1-1.5 1.5-1.5 3 0 6-5 11-11 10 4-2 6-6 6-9 0-2 1-3.5 2.5-4Z"/><path d="M14 6c0-1 .5-2 1.5-3"/>'],
		vejetaryen: ['Vejetaryen', '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/>'],
		vegan: ['Vegan', '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"/><path d="M5 19 13 11"/>'],
		glutensiz: ['Glutensiz', '<path d="M12 21V8M12 8c-2-1-3-3-3-5 2 1 3 3 3 5Zm0 0c2-1 3-3 3-5-2 1-3 3-3 5Zm0 5c-2-1-3-3-3-5 2 1 3 3 3 5Zm0 0c2-1 3-3 3-5-2 1-3 3-3 5Z"/><path d="M4 4l16 16"/>']
	};
	function badge(b) {
		var d = BADGE[b];
		if (!d) return '';
		return '<span class="m-badge b-' + b + '">' + (d[1] ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d[1] + '</svg>' : '') + esc(d[0]) + '</span>';
	}
	var MARK = '<svg class="m-mark" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M24 5l5.2 10.6 11.6 1.7-8.4 8.2 2 11.6L24 31.6l-10.4 5.5 2-11.6-8.4-8.2 11.6-1.7Z"/></svg>';

	/* ---------- Menü ---------- */
	function item(it, sizes) {
		var multi = sizes.length > 1 && it.prices.length > 1;
		var prices = it.soldout
			? '<span class="m-out">Tükendi</span>'
			: (it.old ? '<s>' + esc(it.old) + '</s>' : '') + it.prices.map(function (p) { return '<b>' + esc(p) + '</b>'; }).join('');
		return '<div class="m-item' + (it.image ? ' has-img' : '') + (it.soldout ? ' is-soldout' : '') + '">' +
			(it.image ? '<img class="m-img" src="' + esc(it.image) + '" alt="" loading="eager">' : '<span class="m-img"></span>') +
			'<div class="m-txt"><div class="m-name">' + esc(it.name) + it.badges.map(badge).join('') + '</div>' +
			(it.desc ? '<p class="m-desc">' + esc(it.desc) + '</p>' : '') + '</div>' +
			'<div class="m-prices' + (multi ? ' multi' : '') + '">' + prices + '</div></div>';
	}

	function cat(c) {
		var multi = c.sizes.length > 1 && c.items.some(function (i) { return i.prices.length > 1; });
		return '<section class="m-cat">' +
			'<header class="m-cat-head"><span class="m-ci">' + catIcon(c.icon) + '</span>' +
			'<h2>' + esc(c.name) + (c.note ? '<small>' + esc(c.note) + '</small>' : '') + '</h2>' +
			(multi ? '<div class="m-sizes">' + c.sizes.slice(0, 3).map(function (s) { return '<span>' + esc(s) + '</span>'; }).join('') + '</div>' : '<span></span>') +
			'</header>' + c.items.map(function (i) { return item(i, multi ? c.sizes : []); }).join('') + '</section>';
	}

	function render(d) {
		var sc = d.screen;
		root.className = 'scr theme-' + sc.theme + ' layout-' + sc.layout + (isPortrait() ? ' is-portrait' : '');
		var title = $('.m-head h1');
		title.textContent = sc.title || '';
		var logo = $('.m-logo');
		if (sc.logo) { logo.src = sc.logo; logo.hidden = false; } else { logo.hidden = true; }
		$('.m-foot-text').textContent = sc.footer || '';

		var cols = $('.m-cols');
		cols.innerHTML = d.categories.length ? d.categories.map(cat).join('') : '<div class="m-empty">Menüde gösterilecek ürün yok.</div>';
		layout();
		promos(true);
	}

	function isPortrait() { return window.innerHeight > window.innerWidth * 1.05; }

	/* Sütun sayısı ekran genişliğine göre; sığmayan menü sayfalara bölünür ve sırayla gösterilir.
	   Az taşan menüler sayfaya bölünmek yerine bir miktar küçültülür. */
	function layout() {
		var sc = state.screen;
		var menu = $('.m-menu'), cols = $('.m-cols');
		var n = sc.columns || (sc.layout === 'menu_promo' ? 2 : 3);
		if (isPortrait()) n = Math.min(n, sc.columns ? sc.columns : 2);
		cols.style.setProperty('--cols', n);
		cols.style.columnFill = 'auto';
		cols.style.transform = '';
		priceWidth(cols);
		var scale = 1;
		cols.style.setProperty('--scale', 1);
		pages = count(menu, cols);
		if (pages > 1) {
			for (var s = .96; s >= .8; s -= .04) {
				cols.style.setProperty('--scale', s);
				if (count(menu, cols) === 1) { scale = s; break; }
			}
			if (scale === 1) cols.style.setProperty('--scale', 1);
			pages = count(menu, cols);
		}
		// Ekranın çoğu boş kalıyorsa yazılar büyütülür (uzaktan okunurluk)
		if (pages === 1 && scale === 1) {
			for (var g = 1.05; g <= 1.4; g += .05) {
				cols.style.setProperty('--scale', g);
				if (count(menu, cols) > 1) { cols.style.setProperty('--scale', g - .05); break; }
			}
			pages = count(menu, cols);
		}
		// Tek sayfaya sığan menü sütunlara dengeli dağıtılır
		if (pages === 1) cols.style.columnFill = 'balance';
		page = Math.min(page, pages - 1);
		dots();
		go(page);
		clearInterval(pageTimer);
		if (pages > 1) pageTimer = setInterval(function () { go((page + 1) % pages); }, sc.page * 1000);
	}

	function count(menu, cols) {
		var w = menu.clientWidth;
		var gap = parseFloat(getComputedStyle(cols).columnGap) || 0;
		return Math.max(1, Math.ceil((cols.scrollWidth + gap) / (w + gap) - 0.02));
	}

	/* Boy seçenekli fiyat sütunları aynı genişlikte olsun */
	function priceWidth(cols) {
		cols.style.removeProperty('--pw');
		var max = 0;
		cols.querySelectorAll('.m-prices.multi b, .m-sizes span').forEach(function (b) {
			b.style.width = 'auto';
			max = Math.max(max, b.getBoundingClientRect().width);
			b.style.width = '';
		});
		if (max) cols.style.setProperty('--pw', Math.ceil(max + 14) + 'px');
	}

	function go(i) {
		page = i;
		var menu = $('.m-menu'), cols = $('.m-cols');
		var gap = parseFloat(getComputedStyle(cols).columnGap) || 0;
		cols.style.transform = 'translateX(' + (-i * (menu.clientWidth + gap)) + 'px)';
		var ds = wrap.querySelectorAll('.m-pages i');
		ds.forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
	}

	function dots() {
		var el = $('.m-pages');
		el.innerHTML = pages > 1 ? new Array(pages + 1).join('<i></i>') : '';
	}

	/* ---------- Kampanyalar (gün ve saat aralığına göre) ---------- */
	function local() { return new Date(Date.now() + skew + tzOffset * 1000); }

	function activeNow(p) {
		var t = local();
		var day = t.getUTCDay() === 0 ? 7 : t.getUTCDay();
		if (p.days && p.days.indexOf(String(day)) === -1) return false;
		var date = t.toISOString().slice(0, 10);
		if (p.dfrom && date < p.dfrom) return false;
		if (p.dto && date > p.dto) return false;
		var hm = ('0' + t.getUTCHours()).slice(-2) + ':' + ('0' + t.getUTCMinutes()).slice(-2);
		if (p.from && p.to) {
			if (p.from <= p.to) { if (hm < p.from || hm >= p.to) return false; }
			else if (hm < p.from && hm >= p.to) return false; // gece yarısını aşan aralık
		}
		return true;
	}

	function promos(force) {
		var box = $('.m-promo');
		if (!state || state.screen.layout === 'menu') {
			clearTimeout(slideTimer);
			videoStop(false);
			return;
		}
		var list = (state.promos || []).filter(activeNow);
		var sig = list.map(function (p) { return p.id; }).join(',');
		if (!force && sig === activePromos.sig) return;
		activePromos = list;
		activePromos.sig = sig;
		clearTimeout(slideTimer);
		videoStop(false);
		if (!list.length) {
			box.innerHTML = '<div class="m-slide c-dark is-on">' + MARK.replace('m-mark', 'm-mark is-big') + '<h3>' + esc(state.screen.title || '') + '</h3><p>Afiyet olsun</p></div>';
			return;
		}
		box.innerHTML = list.map(function (p) {
			var v = p.video;
			return '<div class="m-slide c-' + esc(p.color) + (p.image ? ' has-img' : '') + (v ? ' is-video' + (v.text ? ' v-text' : '') : '') + '">' +
				(p.image ? '<img src="' + esc(p.image) + '" alt="">' : MARK.replace('m-mark', 'm-mark is-big')) +
				(v ? '<div class="m-video' + (v.fit === 'cover' ? ' fit-cover' : '') + '"></div>' : '') +
				'<h3>' + esc(p.title) + '</h3>' + (p.subtitle ? '<p>' + esc(p.subtitle) + '</p>' : '') +
				(p.price ? '<div class="m-pp"><b>' + esc(p.price) + '</b>' + (p.old ? '<s>' + esc(p.old) + '</s>' : '') + '</div>' : '') +
				'</div>';
		}).join('') + (list.length > 1 ? '<div class="m-dots">' + new Array(list.length + 1).join('<i></i>') + '</div>' : '');
		slide = -1;
		next();
	}

	/* Sıradaki slayt. Görsel slaytlar ekranın slayt süresi kadar, videolu slaytlar video bitene kadar kalır. */
	function next() {
		var s = wrap.querySelectorAll('.m-slide');
		clearTimeout(slideTimer);
		videoStop(s.length > 1);
		if (!s.length) return;
		slide = (slide + 1) % s.length;
		s.forEach(function (el, i) { el.classList.toggle('is-on', i === slide); });
		var d = wrap.querySelectorAll('.m-dots i');
		d.forEach(function (el, i) { el.classList.toggle('is-on', i === slide); });
		dotColor();
		var p = activePromos[slide];
		if (p && p.video && s[slide].querySelector('.m-video')) videoStart(p, s[slide]);
		else if (s.length > 1) slideTimer = setTimeout(next, state.screen.promo * 1000);
	}

	/* Slaytın rengine göre noktaların rengi */
	function dotColor() {
		var dots = $('.m-dots'), on = wrap.querySelector('.m-slide.is-on');
		if (dots && on) dots.style.color = getComputedStyle(on).color;
	}

	/* ---------- Video slaytları: YouTube, Vimeo veya doğrudan dosya ----------
	   Video sessiz başlar ve oynadığı anlaşılınca görünür olur; bitince sıradaki slayta geçilir.
	   Başlamazsa (internet yok, gömme kapalı, otomatik oynatma engelli) slayt görseli ve yazısıyla kalır. */
	var YT = 'https://www.youtube-nocookie.com', VM = 'https://player.vimeo.com';
	var VIDEO_MAX = 1800000; // bitişi algılanamayan video en çok 30 dakika kalır
	var video = null, videoFails = {};

	function videoSrc(v, loop) {
		if (v.type === 'youtube') {
			return YT + '/embed/' + v.id + '?autoplay=1&mute=1&controls=0&rel=0&playsinline=1&disablekb=1&fs=0&iv_load_policy=3' +
				'&enablejsapi=1&origin=' + encodeURIComponent(location.origin) +
				(v.start ? '&start=' + v.start : '') + (loop ? '&loop=1&playlist=' + v.id : '');
		}
		if (v.type === 'vimeo') {
			return VM + '/video/' + v.id + '?autoplay=1&muted=1&controls=0&title=0&byline=0&portrait=0&autopause=0&playsinline=1&dnt=1' +
				'&loop=' + (loop ? 1 : 0) + (v.h ? '&h=' + v.h : '') + (v.start ? '#t=' + v.start + 's' : '');
		}
		return v.src;
	}

	function videoStart(p, el) {
		var v = p.video, box = el.querySelector('.m-video');
		// Tek slayt varsa video kendi içinde döner
		var c = { p: p, v: v, el: el, box: box, loop: activePromos.length === 1 && !v.seconds, t0: Date.now(), started: false, ready: false, beat: 0, unmuted: 0, kick: 0 };
		var node;
		function on(fn) { return function () { if (video === c) fn(); }; }
		if (v.type === 'file') {
			node = document.createElement('video');
			node.muted = true;
			node.setAttribute('muted', '');
			node.setAttribute('playsinline', '');
			node.autoplay = true;
			node.loop = c.loop;
			node.preload = 'auto';
			node.addEventListener('playing', on(videoPlaying));
			node.addEventListener('timeupdate', on(videoBeat));
			node.addEventListener('pause', on(videoPaused));
			node.addEventListener('ended', on(videoEnded));
			node.addEventListener('error', on(videoFail));
			node.src = v.src;
		} else {
			node = document.createElement('iframe');
			node.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture');
			node.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
			node.setAttribute('frameborder', '0');
			node.setAttribute('tabindex', '-1');
			node.src = videoSrc(v, c.loop);
		}
		c.node = node;
		video = c;
		box.appendChild(node);
		videoFit();
		if (v.type === 'file') videoCmd('play');
		// YouTube oynatıcısı, kendisine "dinliyorum" denince durumunu bildirmeye başlar
		if (v.type === 'youtube') c.hello = setInterval(on(function () { videoPost({ event: 'listening', id: 1, channel: 'widget' }); }), 400);
		c.wait = setTimeout(on(videoFail), videoFails[p.id] ? 12000 : 25000);
		// Oynarken takılıp kalan video (bağlantı koptu vb.) ekranda donmuş kalmasın
		c.pulse = setInterval(on(function () { if (c.started && Date.now() - c.beat > 30000) videoFail(); }), 5000);
	}

	function videoBeat() { if (video) video.beat = Date.now(); }

	/* soft: slayt değişirken video, geçiş bitene kadar yerinde kalır */
	function videoStop(soft) {
		var c = video;
		video = null;
		if (!c) return;
		clearTimeout(c.wait);
		clearInterval(c.hello);
		clearInterval(c.pulse);
		function remove() {
			if (!video || video.el !== c.el) c.el.classList.remove('is-playing');
			if (c.v.type === 'file') { try { c.node.pause(); c.node.removeAttribute('src'); c.node.load(); } catch (e) {} }
			if (c.node.parentNode) c.node.parentNode.removeChild(c.node);
		}
		if (soft) setTimeout(remove, 900); else remove();
	}

	/* "Doldur": çerçeve kutudan büyük tutulup ortalanır, taşan kenarlar kırpılır */
	function videoFit() {
		var c = video;
		if (!c || c.v.type === 'file' || c.v.fit !== 'cover') return;
		var W = c.box.clientWidth, H = c.box.clientHeight, r = c.v.portrait ? 9 / 16 : 16 / 9;
		var w = Math.max(W, H * r), h = w / r;
		c.node.style.width = Math.ceil(w) + 'px';
		c.node.style.height = Math.ceil(h) + 'px';
		c.node.style.left = Math.round((W - w) / 2) + 'px';
		c.node.style.top = Math.round((H - h) / 2) + 'px';
	}

	function videoPost(msg) {
		var c = video;
		try { c.node.contentWindow.postMessage(c.v.type === 'youtube' ? JSON.stringify(msg) : msg, c.v.type === 'youtube' ? YT : VM); } catch (e) {}
	}
	function yt(func, args) { videoPost({ event: 'command', func: func, args: args || [], id: 1, channel: 'widget' }); }
	function vm(method, value) { videoPost(value === undefined ? { method: method } : { method: method, value: value }); }

	function videoCmd(cmd) {
		var c = video;
		if (c.v.type === 'file') {
			if (cmd === 'play') {
				try { var pr = c.node.play(); if (pr && pr.catch) pr.catch(function () {}); } catch (e) {}
			} else c.node.muted = cmd === 'mute';
		} else if (c.v.type === 'youtube') {
			if (cmd === 'play') yt('playVideo');
			else if (cmd === 'mute') yt('mute');
			else { yt('unMute'); yt('setVolume', [100]); }
		} else {
			if (cmd === 'play') vm('play');
			else if (cmd === 'mute') vm('setMuted', true);
			else { vm('setMuted', false); vm('setVolume', 1); }
		}
	}

	function videoPlaying() {
		var c = video;
		if (!c) return;
		if (c.started) {
			if (c.loop) clearTimeout(slideTimer); // döngü yeniden başladı
			return;
		}
		c.started = true;
		c.beat = Date.now();
		clearTimeout(c.wait);
		delete videoFails[c.p.id];
		c.el.classList.add('is-playing');
		dotColor();
		if (c.v.type === 'youtube') yt('unloadModule', ['captions']); // izleyicinin hesabından gelen altyazı açılmasın
		if (c.v.seconds) slideTimer = setTimeout(next, c.v.seconds * 1000);
		else if (!c.loop) slideTimer = setTimeout(next, VIDEO_MAX);
		if (c.v.sound) { c.unmuted = Date.now(); videoCmd('unmute'); }
	}

	function videoPaused() {
		var c = video;
		if (!c || !c.started || (c.v.type === 'file' && c.node.ended)) return;
		var now = Date.now();
		// Ses açılınca tarayıcı videoyu durdurduysa sesli oynatmaya izin yok demektir: sessiz devam edilir
		if (c.unmuted && now - c.unmuted < 5000) { c.unmuted = 0; videoCmd('mute'); }
		if (now - c.kick > 1500) { c.kick = now; videoCmd('play'); }
	}

	function videoEnded() {
		var c = video;
		if (!c) return;
		clearTimeout(slideTimer);
		// Döngüdeki video kendisi yeniden başlar; başlamazsa slayt baştan kurulur
		if (c.loop) slideTimer = setTimeout(next, 4000);
		else next();
	}

	function videoFail() {
		var c = video;
		if (!c) return;
		videoFails[c.p.id] = 1;
		clearTimeout(slideTimer);
		videoStop(false);
		// Slayt videosuz gösterilir; tek slaytsa bir dakika sonra yeniden denenir
		slideTimer = setTimeout(next, activePromos.length > 1 ? Math.max(0, state.screen.promo * 1000 - (Date.now() - c.t0)) : 60000);
	}

	window.addEventListener('message', function (ev) {
		var c = video, d = ev.data;
		if (!c || c.v.type === 'file' || !c.node.contentWindow || ev.source !== c.node.contentWindow) return;
		if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) { return; } }
		if (!d || typeof d !== 'object') return;
		if (c.v.type === 'youtube') {
			if (!c.ready) {
				c.ready = true;
				clearInterval(c.hello);
				yt('addEventListener', ['onStateChange']);
				yt('addEventListener', ['onError']);
			}
			if (d.event === 'onError') { videoFail(); return; }
			if (d.info && typeof d.info.currentTime === 'number' && d.info.currentTime !== c.at) { c.at = d.info.currentTime; videoBeat(); }
			var st = d.event === 'onStateChange' ? d.info : (d.info && typeof d.info.playerState === 'number' ? d.info.playerState : null);
			if (st === 1) videoPlaying();
			else if (st === 2) videoPaused();
			else if (st === 0) videoEnded();
		} else {
			// Vimeo kendiliğinden başlar; hazır olunca ayrıca "play" göndermek otomatik oynatmayı kilitliyor
			if (d.event === 'ready') {
				if (!c.ready) {
					c.ready = true;
					['playing', 'timeupdate', 'pause', 'ended'].forEach(function (n) { vm('addEventListener', n); });
				}
			} else if (d.event === 'timeupdate' || d.event === 'playProgress') {
				videoBeat();
				if (d.data && d.data.seconds > 0.2) videoPlaying();
			} else if (d.event === 'playing') videoPlaying();
			else if (d.event === 'pause') videoPaused();
			else if (d.event === 'ended' || d.event === 'finish') videoEnded();
		}
	});

	/* ---------- Saat ---------- */
	function clock() {
		var t = local();
		$('.m-clock').textContent = ('0' + t.getUTCHours()).slice(-2) + ':' + ('0' + t.getUTCMinutes()).slice(-2);
	}

	/* ---------- Veri ---------- */
	function apply(d) {
		if (d.now) skew = d.now * 1000 - Date.now();
		if (typeof d.tz_offset === 'number') tzOffset = d.tz_offset;
		state = d;
		render(d);
		clock();
	}

	function offline(on) {
		var el = document.querySelector('.m-offline');
		if (on && !el) { el = document.createElement('div'); el.className = 'm-offline'; document.body.appendChild(el); }
		if (el) {
			if (on) {
				var t = new Date(lastOk + skew + tzOffset * 1000);
				el.textContent = 'Bağlantı yok · son güncelleme ' + ('0' + t.getUTCHours()).slice(-2) + ':' + ('0' + t.getUTCMinutes()).slice(-2);
			} else el.remove();
		}
	}

	function poll() {
		var x = new XMLHttpRequest();
		var v = state ? encodeURIComponent(state.version) : '';
		x.open('GET', api + '&v=' + v + '&_=' + Date.now());
		x.timeout = 15000;
		x.onload = function () {
			var d = null;
			try { d = JSON.parse(x.responseText); } catch (e) {}
			if (x.status === 200 && d && d.ok) {
				lastOk = Date.now();
				offline(false);
				if (d.now) skew = d.now * 1000 - Date.now();
				if (updated(d.app)) return;
				if (!d.same) {
					apply(d);
					try { localStorage.setItem(CACHE, JSON.stringify(d)); } catch (e) {}
				}
			} else offline(true);
			schedule();
		};
		x.onerror = x.ontimeout = function () { offline(true); schedule(); };
		x.send();
	}
	function schedule() { clearTimeout(pollTimer); pollTimer = setTimeout(poll, 30000); }

	/* Yazılım güncellendiyse ekran yeni sürümü almak için kendini yeniler (10 dakikada en çok bir kez) */
	function updated(v) {
		if (!v || !APP || v === APP) return false;
		try {
			var k = CACHE + '-reload';
			if (Date.now() - (+sessionStorage.getItem(k) || 0) < 600000) return false;
			sessionStorage.setItem(k, String(Date.now()));
		} catch (e) { return false; }
		location.reload();
		return true;
	}

	var initial = null;
	try { initial = JSON.parse(document.getElementById('initial').textContent); } catch (e) {}
	if (!initial || !initial.ok) { try { initial = JSON.parse(localStorage.getItem(CACHE)); } catch (e) {} }
	if (initial && initial.ok) apply(initial);
	if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (state) layout(); });
	// Görseller yüklenince yükseklik değişebilir
	window.addEventListener('load', function () { if (state) layout(); });
	window.addEventListener('resize', function () { if (state) render(state); });
	setInterval(clock, 1000);
	setInterval(function () { promos(false); }, 30000);
	schedule();
	setInterval(function () {
		var t = local();
		if (t.getUTCHours() === 4 && t.getUTCMinutes() === 0 && Date.now() - lastOk < 600000) location.reload();
	}, 60000);
})();
