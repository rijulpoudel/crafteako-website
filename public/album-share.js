// The studio albums and the standalone scrapbook both pass their canonical URL.
// A visitor's current address may include a single photo or a chapter.
export async function shareAlbum(title, url) {
  const data = { title, url }
  let native = typeof navigator.share === 'function'
  if (native && matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share(data)
      return
    } catch (error) {
      if (error?.name === 'AbortError') return
      native = false
    }
  }

  const dialog = document.createElement('dialog')
  dialog.className = 'album-share-dialog'
  dialog.setAttribute('aria-label', 'Share album')
  dialog.innerHTML = `
    <div class="share-heading">
      <div>Share entire album</div>
      <button type="button" aria-label="Close sharing">×</button>
    </div>
    <div class="share-preview">
      <img alt="" hidden>
      <strong></strong>
    </div>
    <textarea aria-label="Album link" rows="2" readonly></textarea>
    <div class="share-actions">
      <button type="button" autofocus>Copy link</button>
      <button type="button">Share via…</button>
    </div>
    <div role="status"></div>`
  const image = dialog.querySelector('img')
  const cover = document.querySelector('meta[property="og:image"]')?.content
  if (cover) {
    image.onerror = () => { image.hidden = true }
    image.src = cover
    image.hidden = false
  }
  dialog.querySelector('strong').textContent = title
  const link = dialog.querySelector('textarea')
  link.value = url
  link.onclick = () => link.select()
  const [close, copy, send] = dialog.querySelectorAll('button')
  const status = dialog.querySelector('[role="status"]')
  close.onclick = () => dialog.close()
  dialog.onclick = event => {
    if (event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close()
  }
  dialog.onclose = () => dialog.remove()
  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url)
      status.textContent = 'Album link copied'
    } catch {
      link.focus()
      link.select()
      status.textContent = 'Copy the selected link to share this album.'
    }
  }
  copy.onclick = copyLink
  send.hidden = !native
  send.onclick = async () => {
    try {
      await navigator.share(data)
      dialog.close()
    } catch (error) {
      if (error?.name !== 'AbortError') status.textContent = 'Use Copy link to share this album.'
    }
  }
  document.body.append(dialog)
  dialog.showModal()
  if (!native) await copyLink()
}
