/*
 * Copyright (c) 2026 Huawei Device Co., Ltd.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

/**
 * Fallback page of the knock share App Linking addresses.
 *
 * When the app is installed and the domain is verified, the system opens the app instead of this
 * page. This page is what the reader sees otherwise, so it renders the same content card as the app
 * from the same sample data, and offers the install entry. The card actions are a preview only.
 *
 * The scene comes from the body data attribute, the content id from the query. Both are validated
 * before anything is written into the page.
 */
(function () {
  'use strict';

  var body = document.body;
  // Sample pictures live next to the page, so the site also works from file://.
  var SAMPLES = (body.dataset.assets || './assets') + '/samples';
  // Clips of the short videos, published next to the page.
  var CLIPS = (body.dataset.assets || './assets') + '/videos';

  // Sample posts, mirroring PostRepository of the app.
  var POSTS = {
    sanjiangyuan: {
      author: '摄影视觉',
      tag: '风景摄影领域作者',
      avatar: SAMPLES + '/avatar-post.jpg',
      images: [
        SAMPLES + '/post-1.jpg',
        SAMPLES + '/post-2.jpg',
        SAMPLES + '/post-3.jpg',
        SAMPLES + '/post-4.jpg',
        SAMPLES + '/post-5.jpg',
        SAMPLES + '/post-6.jpg',
        SAMPLES + '/post-7.jpg',
        SAMPLES + '/post-8.jpg',
        SAMPLES + '/post-9.jpg'
      ],
      text: '三江源地区位于青海省南部，平均海拔4000米以上，这里是长江、黄河和澜沧江的源头汇水区，' +
        '被誉为“中华水塔”。雪山、湖泊与湿地在高原上连成一片，清晨风停的时候，湖面会把云影和山脊完整地收进水里。',
      like: 15000,
      favorite: 390,
      comment: 2880,
      comments: [
        { name: "摄影爱好者", avatar: SAMPLES + "/avatar-1.jpg", content: "拍得太棒了！构图和光线都很完美", sub: "", like: 128, time: '10-23', replies: 0, location: "北京" },
        { name: "旅行达人", avatar: SAMPLES + "/avatar-2.jpg", content: "这个地方我也去过，风景确实很美", sub: "摄影视觉：我也想去看看，能分享下具体位置吗？", like: 86, time: '10-23', replies: 12, location: "上海" },
        { name: "视觉艺术家", avatar: SAMPLES + "/avatar-3.jpg", content: "色彩搭配很和谐，学习了！", sub: "", like: 245, time: '10-22', replies: 0, location: "广州" }
      ]
    }
  };

  // Sample short videos, mirroring ShortVideoRepository of the app.
  var VIDEOS = {
    coast: {
      author: '摄影视觉', caption: '清晨的海岸线', cover: SAMPLES + '/video-1.jpg',
      src: CLIPS + '/coast.mp4', avatar: SAMPLES + '/avatar-1.jpg',
      like: 1557, favorite: 356, comment: 566, share: 148
    },
    brand: {
      author: '品牌影像', caption: '品牌大使影像', cover: SAMPLES + '/video-2.jpg',
      src: CLIPS + '/brand.mp4', avatar: SAMPLES + '/avatar-2.jpg',
      like: 986, favorite: 214, comment: 352, share: 76
    },
    camera: {
      author: '影像实验室', caption: '全新影像系统', cover: SAMPLES + '/video-3.jpg',
      src: CLIPS + '/camera.mp4', avatar: SAMPLES + '/avatar-3.jpg',
      like: 2304, favorite: 801, comment: 418, share: 263
    },
    kvintro: {
      author: '灵感记录者', caption: '光影与城市', cover: SAMPLES + '/video-4.jpg',
      src: CLIPS + '/kvintro.mp4', avatar: SAMPLES + '/avatar-4.jpg',
      like: 742, favorite: 129, comment: 203, share: 54
    },
    kvpopup: {
      author: '概念短片社', caption: '色彩与节奏', cover: SAMPLES + '/video-5.jpg',
      src: CLIPS + '/kvpopup.mp4', avatar: SAMPLES + '/avatar-5.jpg',
      like: 1120, favorite: 308, comment: 265, share: 97
    }
  };

  // Same slug rule as the app: letters, digits, dash and underscore, at most 64 characters.
  var ID_PATTERN = /^[A-Za-z0-9_-]{1,64}$/;
  // Labels of the shareable scenes.
  var SCENE_LABELS = { post: '社交帖子', video: '短视频' };
  // Store entry of the sample, opened when the app is not installed.
  var STORE_URL = 'https://appgallery.huawei.com/app/detail?id=';
  var params = new URLSearchParams(window.location.search);
  var scene = resolveScene();
  var id = params.get('id') || '';
  var validId = ID_PATTERN.test(id);
  var known = Object.prototype.hasOwnProperty.call(SCENE_LABELS, scene);

  // Opened from the disk without an id: show the first sample of the scene, so a double click works.
  if (!validId && known && window.location.protocol === 'file:') {
    var firstId = Object.keys(scene === 'post' ? POSTS : VIDEOS)[0];
    if (firstId) {
      id = firstId;
      validId = true;
    }
  }

  var content = known ? lookup() : undefined;

  var elements = {
    content: document.getElementById('content'),
    empty: document.getElementById('empty'),
    installs: document.querySelectorAll('[data-install]')
  };

  /**
   * Scene of the page: the data attribute wins, then the query, then the first path segment.
   * @returns {string} A known scene, or 'unknown'.
   */
  function resolveScene() {
    var fromBody = (body.dataset.scene || '').toLowerCase();
    if (Object.prototype.hasOwnProperty.call(SCENE_LABELS, fromBody)) {
      return fromBody;
    }
    var fromQuery = (params.get('scene') || '').toLowerCase();
    if (Object.prototype.hasOwnProperty.call(SCENE_LABELS, fromQuery)) {
      return fromQuery;
    }
    var segment = (window.location.pathname.split('/')[1] || '').toLowerCase();
    return Object.prototype.hasOwnProperty.call(SCENE_LABELS, segment) ? segment : 'unknown';
  }

  /**
   * Content of the address, when the id names one of the samples.
   * @returns {Object|undefined} The post or video entry, undefined when unknown.
   */
  function lookup() {
    var table = scene === 'post' ? POSTS : VIDEOS;
    return validId && Object.prototype.hasOwnProperty.call(table, id) ? table[id] : undefined;
  }

  /**
   * Store entry of the app, taken from the bundle name of the page.
   * @returns {string} The store address, or an empty string when the page carries no bundle name.
   */
  function storeUrl() {
    var bundle = body.dataset.bundle || '';
    return bundle ? STORE_URL + encodeURIComponent(bundle) : '';
  }

  /**
   * Counts of the cards, folded the way the app folds them.
   * @param {number} count Raw count.
   * @returns {string} Count with the unit of the language, for example 1.5万.
   */
  function formatCount(count) {
    if (count >= 10000) {
      var value = Math.round(count / 1000) / 10;
      return value + '万';
    }
    return String(count);
  }

  /**
   * Writes a text into the element when the page carries it.
   * @param {Element|null} element Target element.
   * @param {string} text Text to write.
   */
  function setText(element, text) {
    if (element) {
      element.textContent = text;
    }
  }

  /**
   * Writes an address or a source into the element when the page carries it.
   * @param {Element|null} element Target element.
   * @param {string} value Source or address.
   */
  function setSource(element, value) {
    if (element && value) {
      element.setAttribute('src', value);
    }
  }

  // Renders the post card: carousel, author, body and the counters of the bar.
  function renderPost(post) {
    setSource(document.getElementById('post-avatar'), post.avatar);
    setText(document.getElementById('post-name'), post.author);
    setText(document.getElementById('post-tag'), post.tag);
    setText(document.getElementById('post-text'), post.text);
    setText(document.getElementById('post-like'), formatCount(post.like));
    setText(document.getElementById('post-favorite'), formatCount(post.favorite));
    setText(document.getElementById('post-comment'), formatCount(post.comment));

    var slides = document.getElementById('post-slides');
    var dots = document.getElementById('post-dots');
    if (!slides || !dots) {
      return;
    }
    slides.textContent = '';
    dots.textContent = '';
    post.images.forEach(function (source, index) {
      var slide = document.createElement('div');
      slide.className = 'post__slide';
      var image = document.createElement('img');
      image.src = source;
      image.alt = index === 0 ? post.author + ' 的图片' : '';
      image.loading = index === 0 ? 'eager' : 'lazy';
      image.decoding = 'async';
      slide.appendChild(image);
      slides.appendChild(slide);

      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = index === 0 ? 'post__dot post__dot--active' : 'post__dot';
      dot.setAttribute('aria-label', '第 ' + (index + 1) + ' 张，共 ' + post.images.length + ' 张');
      dots.appendChild(dot);
    });

    var prevButton = document.getElementById('post-prev');
    var nextButton = document.getElementById('post-next');
    if (post.images.length <= 1) {
      dots.hidden = true;
      if (prevButton) {
        prevButton.hidden = true;
      }
      if (nextButton) {
        nextButton.hidden = true;
      }
      return;
    }
    setupCarousel(slides, dots, post.images.length);
  }

  /**
   * Wires the banner: dots, side arrows, drag and keyboard switching.
   * @param {HTMLElement} slides Scroll container of the pictures.
   * @param {HTMLElement} dots Container of the dot buttons.
   * @param {number} total Number of pictures.
   */
  function setupCarousel(slides, dots, total) {
    var width = function () {
      return slides.clientWidth || 1;
    };
    var current = function () {
      return Math.min(total - 1, Math.max(0, Math.round(slides.scrollLeft / width())));
    };
    var goTo = function (index) {
      slides.scrollTo({ left: index * width(), behavior: 'smooth' });
    };
    var step = function (delta) {
      goTo((current() + delta + total) % total);
    };

    var sync = function () {
      var index = current();
      var children = dots.children;
      for (var i = 0; i < children.length; i += 1) {
        var active = i === index;
        children[i].className = active ? 'post__dot post__dot--active' : 'post__dot';
        children[i].setAttribute('aria-current', active ? 'true' : 'false');
      }
    };

    for (var i = 0; i < dots.children.length; i += 1) {
      (function (index) {
        dots.children[index].addEventListener('click', function () {
          goTo(index);
        });
      })(i);
    }

    var prev = document.getElementById('post-prev');
    var next = document.getElementById('post-next');
    if (prev) {
      prev.addEventListener('click', function () {
        step(-1);
      });
    }
    if (next) {
      next.addEventListener('click', function () {
        step(1);
      });
    }

    slides.addEventListener('scroll', sync, { passive: true });
    slides.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        step(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        step(1);
      }
    });

    // Mouse drag: touch screens already scroll the container with the finger.
    var dragging = false;
    var startX = 0;
    var startLeft = 0;
    slides.addEventListener('pointerdown', function (event) {
      if (event.pointerType !== 'mouse') {
        return;
      }
      dragging = true;
      startX = event.clientX;
      startLeft = slides.scrollLeft;
    });
    slides.addEventListener('pointermove', function (event) {
      if (!dragging) {
        return;
      }
      slides.scrollLeft = startLeft - (event.clientX - startX);
    });
    var stopDrag = function () {
      dragging = false;
    };
    slides.addEventListener('pointerup', stopDrag);
    slides.addEventListener('pointercancel', stopDrag);
    slides.addEventListener('pointerleave', stopDrag);
  }

  // Renders the video card: cover, author line, overlay counters and the playback strip.
  function renderVideo(video) {
    setSource(document.getElementById('video-cover'), video.cover);
    setSource(document.getElementById('video-avatar'), video.avatar);
    setText(document.getElementById('video-author'), '@' + video.author);
    setText(document.getElementById('video-caption'), video.caption);
    setText(document.getElementById('video-like'), formatCount(video.like));
    setText(document.getElementById('video-favorite'), formatCount(video.favorite));
    setText(document.getElementById('video-comment'), formatCount(video.comment));
    setText(document.getElementById('video-share'), formatCount(video.share));

    var media = document.getElementById('video-media');
    if (media) {
      media.poster = video.cover;
      media.src = video.src;
    }
  }

  // Playback of the short video: muted autoplay, a tap on the card pauses or resumes it.
  function setupPlayback() {
    var media = document.getElementById('video-media');
    var surface = document.getElementById('content');
    var progress = document.getElementById('video-progress');
    var playButton = document.getElementById('video-play');
    if (!media || !surface) {
      return;
    }

    var setPlaying = function (playing) {
      surface.classList.toggle('is-playing', playing);
      if (playButton) {
        playButton.hidden = playing;
      }
    };

    var toggle = function () {
      if (media.paused) {
        var started = media.play();
        if (started && typeof started.catch === 'function') {
          started.catch(function () {
            setPlaying(false);
          });
        }
      } else {
        media.pause();
      }
    };

    surface.addEventListener('click', toggle);
    media.addEventListener('play', function () {
      setPlaying(true);
    });
    media.addEventListener('pause', function () {
      setPlaying(false);
    });
    media.addEventListener('timeupdate', function () {
      if (progress && media.duration > 0) {
        progress.style.width = (media.currentTime / media.duration * 100) + '%';
      }
    });
    media.addEventListener('error', function () {
      // The clip could not be loaded: keep the cover of the card.
      media.hidden = true;
      setPlaying(false);
    });

    // Muted autoplay is the one start browsers allow without a gesture.
    var started = media.play();
    if (started && typeof started.catch === 'function') {
      started.catch(function () {
        setPlaying(false);
      });
    }
  }

  // Heart of the comment rows, matching the outlined sys.symbol.heart of the app.
  var HEART_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.1l-1-.93C6.2 14.9 3.3 12.2 3.3 8.9c0-2.6 2-4.6 4.6-4.6 1.5 0 2.9.7 4.1 2 1.2-1.3 2.6-2 4.1-2 2.6 0 4.6 2 4.6 4.6 0 3.3-2.9 6-7.7 10.27l-1 .93z"/></svg>';

  // Renders the comment area of the post card: header count and the comment rows.
  function renderComments(post) {
    var list = document.getElementById('post-comments');
    var total = document.getElementById('post-comment-total');
    if (!list) {
      return;
    }
    setText(total, formatCount(post.comment));
    list.textContent = '';

    (post.comments || []).forEach(function (item) {
      var row = document.createElement('li');
      row.className = 'comment';

      var avatar = document.createElement('img');
      avatar.className = 'avatar avatar--comment';
      avatar.src = item.avatar;
      avatar.alt = '';
      avatar.width = 32;
      avatar.height = 32;
      avatar.loading = 'lazy';
      row.appendChild(avatar);

      var body = document.createElement('div');
      body.className = 'comment__body';

      var head = document.createElement('div');
      head.className = 'comment__head';
      var name = document.createElement('span');
      name.className = 'comment__name';
      name.textContent = item.name;
      var like = document.createElement('span');
      like.className = 'comment__like';
      like.innerHTML = HEART_ICON;
      var likeCount = document.createElement('b');
      likeCount.textContent = String(item.like);
      like.appendChild(likeCount);
      head.appendChild(name);
      head.appendChild(like);

      var text = document.createElement('p');
      text.className = 'comment__text';
      text.textContent = item.content;

      var meta = document.createElement('div');
      meta.className = 'comment__meta';
      var when = document.createElement('span');
      when.textContent = item.time + ' 来自 ' + item.location;
      meta.appendChild(when);
      var reply = document.createElement('span');
      reply.textContent = item.replies > 0 ? item.replies + ' 回复' : '回复';
      if (item.replies > 0) {
        reply.className = 'comment__replies';
      }
      meta.appendChild(reply);

      body.appendChild(head);
      body.appendChild(text);
      body.appendChild(meta);

      if (item.replies > 0 && item.sub) {
        var sub = document.createElement('div');
        sub.className = 'comment__sub';
        var subText = document.createElement('p');
        subText.textContent = item.sub;
        var subLink = document.createElement('span');
        subLink.className = 'comment__sub-link';
        subLink.textContent = '查看全部回复';
        sub.appendChild(subText);
        sub.appendChild(subLink);
        body.appendChild(sub);
      }

      row.appendChild(body);
      list.appendChild(row);
    });
  }

  // Fills the page from the validated address, without ever writing raw query text.
  function render() {
    var store = storeUrl();
    elements.installs.forEach(function (link) {
      if (store) {
        link.href = store;
      } else {
        link.hidden = true;
      }
    });

    var shown = Boolean(content);
    if (elements.content) {
      elements.content.hidden = !shown;
    }
    if (elements.empty) {
      elements.empty.hidden = shown;
    }
    if (!shown) {
      document.title = '内容不存在 · 碰一碰分享';
      return;
    }

    if (scene === 'post') {
      renderPost(content);
      renderComments(content);
      document.title = content.author + ' 的社交帖子 · 碰一碰分享';
    } else {
      renderVideo(content);
      document.title = content.author + ' 的短视频 · 碰一碰分享';
    }
  }

  render();
  setupPlayback();
})();
