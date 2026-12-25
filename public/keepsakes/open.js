// The link fragment stays in the browser. Only encrypted files are requested from the CDN.
(async function openAlbum() {
  const title = document.querySelector('h1');
  const message = document.querySelector('p');
  const retry = document.querySelector('button');
  const slug = /^\/for\/([a-z0-9-]+)$/.exec(location.pathname)?.[1];
  const token = location.hash.slice(1);
  window.addEventListener('hashchange', () => location.reload());

  function incomplete() {
    title.textContent = 'You need the full link.';
    message.textContent = 'Open the link you were sent, including everything after the #.';
  }

  if (!slug || !/^[A-Za-z0-9_-]{43}$/.test(token)) return incomplete();
  if (!window.crypto?.subtle) {
    title.textContent = 'Open this link in your browser.';
    message.textContent = 'Try a current version of Safari, Firefox or Chrome.';
    return;
  }

  try {
    const raw = atob(token.replace(/-/g, '+').replace(/_/g, '/') + '=');
    const key = await crypto.subtle.importKey('raw', Uint8Array.from(raw, c => c.charCodeAt(0)), 'AES-GCM', false, ['decrypt']);
    const root = '/keepsakes/' + slug + '/';
    const encoder = new TextEncoder();

    async function read(name, signal) {
      const res = await fetch(root + name + '.bin', {signal, credentials:'omit', referrerPolicy:'no-referrer'});
      if (!res.ok) throw Error('Album file unavailable');
      const bytes = new Uint8Array(await res.arrayBuffer());
      const algorithm = {name:'AES-GCM', iv:bytes.subarray(0,12), additionalData:encoder.encode(name)};
      const data = await crypto.subtle.decrypt(algorithm, key, bytes.subarray(12));
      if (signal?.aborted) throw new DOMException('Cancelled', 'AbortError');
      return data;
    }

    const page = await read('story');
    const previews = new Map();
    const loading = new WeakMap();
    async function preview(image) {
      const name = loading.get(image);
      if (!name || !image.isConnected) return;
      if (!previews.has(name)) {
        previews.set(name, read(name).then(data => URL.createObjectURL(new Blob([data],{type:'image/jpeg'}))));
      }
      try {
        const url = await previews.get(name);
        if (loading.get(image) === name) image.src = url;
      } catch {
        previews.delete(name);
        image.alt = 'Tap to open this photo';
      }
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        preview(entry.target);
      }
    }, {rootMargin:'500px 0px'});

    window.albumFiles = {
      preview(image, name) {
        loading.set(image, name);
        observer.observe(image);
      },
      forget(container) {
        for (const image of container.querySelectorAll('img')) {
          observer.unobserve(image);
          loading.delete(image);
        }
      },
      async open(name, signal) {
        const type = name.endsWith('.mp4') ? 'video/mp4' : 'image/jpeg';
        const data = await read(name,signal);
        return URL.createObjectURL(new Blob([data],{type}));
      }
    };

    // The only document we render is the authenticated story from the site.
    const book = new DOMParser().parseFromString(new TextDecoder().decode(page), 'text/html');
    const script = document.createElement('script');
    script.textContent = book.querySelector('script').textContent;
    book.querySelector('script').remove();
    document.head.replaceChildren(...book.head.childNodes);
    document.body.replaceWith(book.body);

    // Jump between chapters without replacing the key in the address bar.
    for (const link of document.querySelectorAll('a[href^="#"]')) {
      const target = document.getElementById(link.getAttribute('href').slice(1));
      if (!target) continue;
      link.href = location.href;
      link.addEventListener('click', event => {
        event.preventDefault();
        target.scrollIntoView();
      });
    }
    document.body.append(script);
  } catch (error) {
    if (error.name === 'OperationError') return incomplete();
    title.textContent = 'The album couldn’t load.';
    message.textContent = 'Check your connection and try again.';
    retry.hidden = false;
    retry.onclick = () => location.reload();
  }
})();
