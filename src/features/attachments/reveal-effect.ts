import type { Attachment } from 'svelte/attachments';

export const revealEffect: Attachment<HTMLSpanElement> = (e) => {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

	e.style.display = "inline-block"
	e.style.overflow = "clip"
	e.style.lineHeight = "1"

	const spans = e.textContent.split('').map((c, i) => {
		const el = document.createElement('span');
		el.textContent = c === ' ' ? '\u00A0' : c;;
		el.style.display = "inline-block"

		el.style.setProperty("--t", i.toString())
    el.style.textShadow =
      "0 2ex 0 var(--shadow-color, var(--color-foreground))"

		el.style.transition = "transform 500ms cubic-bezier(0.23, 1, 0.32, 1) calc(5ms * var(--t))"

		return el;
	});

	e.replaceChildren(...spans);

	async function start() {
    spans.forEach(el => {
      el.style.transform = "translateY(-2ex)"
    })
	}
  async function reset() {
    spans.forEach(el => {
      el.style.transform = "translateY(0)"
    })
	}

	e.addEventListener('mouseenter', start);
	e.addEventListener('mouseleave', reset);

	return () => {
		e.removeEventListener('mouseenter', start);
		e.removeEventListener('mouseleave', reset);
	};
};
