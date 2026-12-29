import { createContactForm } from '@/actions/contact-form.action';
import { ContactForm } from '@/components/forms/ContactForm/ContactForm';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const Form = () => {
  return (
    <Card className="border-primary! border">
      <CardHeader>
        <CardTitle className="text-primary">
          <SectionTitle as="h2" size="sm">
            Have a signal? Let&apos;s establish a connection
          </SectionTitle>
        </CardTitle>
      </CardHeader>

      <CardContent>
        <ContactForm action={createContactForm} />
      </CardContent>
    </Card>
  );
};
