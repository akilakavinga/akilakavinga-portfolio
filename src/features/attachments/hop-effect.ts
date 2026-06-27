import type { Attachment } from 'svelte/attachments';
import { gsap } from 'gsap';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(SplitText);

type HopEffectProps = {
	duration?: number;
	delay?: number;
	stagger?: number;
};

export const hopEffect = (
  {duration = 1, delay = 0, stagger = 0.03}: HopEffectProps
): Attachment<HTMLSpanElement> => {
	return (e) => {
		const split = SplitText.create(e, {
			type: 'lines,chars',
			mask: 'lines',
			autoSplit: true,
			onSplit(self) {
				e.style.opacity = '1';
				return gsap.from(self.chars, {
					y: '100%',
					duration,
					opacity: 1,
					ease: 'power2.inOut',
					stagger,
					delay
				});
			}
		});

		return () => {
			split.revert();
		};
	};
};
