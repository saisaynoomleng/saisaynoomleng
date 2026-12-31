'use server';

import ContactEmail from '@/components/emails/ContactEmail';
import db from '@/db';
import { ContactTable } from '@/db/schema';
import resend from '@/lib/resend';
import type { ActionResponse } from '@/lib/types';
import {
  type ContactFormInput,
  ContactFormSchema,
} from '@/lib/validations.schema';

export const createContactForm = async (
  data: ContactFormInput,
): Promise<ActionResponse<ContactFormInput>> => {
  try {
    const result = ContactFormSchema.safeParse(data);

    if (!result.success) {
      const error = result.error.issues[0];

      return {
        success: false,
        errorMessage: error.message,
        ...(error.path && {
          field: error.path.join('.') as keyof ContactFormInput,
        }),
      };
    }

    const { name, email, message } = result.data;

    const [contact] = await db
      .insert(ContactTable)
      .values({
        name,
        email,
        message,
      })
      .returning();

    if (!contact) {
      return {
        success: false,
        errorMessage:
          'Something went wrong while processing your request. Please try again later.',
      };
    }

    if (process.env.CONTACT_EMAIL_ENABLED !== 'false') {
      try {
        const html = ContactEmail({ name: contact.name });

        const { error } = await resend.emails.send({
          from: 'saisaynoomleng <noreply@snoomleng.com>',
          to: [contact.email],
          subject: `I've received your message.`,
          react: html,
        });

        if (error) {
          console.error('Contact email error:', error);

          return {
            success: false,
            errorMessage:
              "We couldn't send the confirmation email. Your message may still have been received.",
          };
        }
      } catch (error) {
        console.error('Contact form email error', error);

        return {
          success: false,
          errorMessage: 'Something went wrong, try again later.',
        };
      }
    }

    return { success: true, message: 'Your message has reached me!' };
  } catch (error) {
    console.error('createContactForm error', error);

    return {
      success: false,
      errorMessage: 'Something went wrong, try again later.',
    };
  }
};
