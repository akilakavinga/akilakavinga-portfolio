import { command, form, getRequestEvent } from '$app/server';
import { contactFormSchema } from '$lib/schema';
import { sleep } from '$lib/utils';
import { invalid } from '@sveltejs/kit';
import { Resend } from 'resend';

export const getEmail = command(async () => {
	await sleep(500);
	return {
		username: 'akilamain28',
		domain: 'gmail'
	};
});

export const contactForm = form(contactFormSchema, async ({ name, email, content }, issue) => {
	const { platform } = getRequestEvent();
	await sleep(1000);
	const resend = new Resend(platform?.env.RESEND_API_KEY);

	const { error: notifyError } = await resend.emails.send({
		from: 'Portfolio <onboarding@resend.dev>', // or your verified domain
		to: 'akilamain28@gmail.com',
		replyTo: email,
		subject: 'Message from ' + name,
		html: `<p>name: ${name}<br>email: ${email}<br>message: ${content}</p>`
	});

	if (notifyError) {
		console.error(notifyError);
		invalid(issue.content('Failed to send message'));
	}

	const { error: confirmError } = await resend.emails.send({
		from: 'Portfolio <onboarding@resend.dev>', // or your verified domain
		to: email,
		replyTo: 'akilamain28@gmail.com',
		subject: `Thanks for reaching out, ${name}!`,
		html: `<p>Hi ${name},<br><br>Thanks for your message — I've received it and will get back to you soon.<br><br>Your message:<br>"${content}"<br><br>Best,<br>Akila</p>`
	});

	if (confirmError) {
		console.error('Confirmation email failed: ', confirmError);
	}
});
