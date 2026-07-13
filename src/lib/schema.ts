import z from 'zod';

export const contactFormSchema = z.object({
	name: z
		.string()
		.min(2, { error: 'Name must be at least 2 characters long.' })
		.max(50, { error: 'Name must be 50 characters or less.' }),

	email: z
		.email({ error: 'Please enter a valid email address.' })
		.min(1, { error: 'Email is required.' }),

	content: z
		.string()
		.min(10, { error: 'Message content must be at least 10 characters long.' })
		.max(1000, { error: 'Message cannot exceed 1000 characters.' })
});
