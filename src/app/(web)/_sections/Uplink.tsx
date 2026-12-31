import { cn } from 'cn';
import { createContactForm } from '@/actions/contact-form.action';
import { ContactForm } from '@/components/forms/ContactForm/ContactForm';
import { SocialLinks } from '@/components/SocialLinks/SocialLinks';
import { Bounded } from '@/components/shared/Bounded/Bounded';
import { SectionEyebrow } from '@/components/shared/SectionEyebrow/SectionEyebrow';
import { SectionTitle } from '@/components/shared/SectionTitle/SectionTitle';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type UplinkProps = {
  className?: string;
};

export const Uplink = ({ className }: UplinkProps) => {
  return (
    <Bounded padding="none" className={cn(className)}>
      <div className="space-y-2">
        <SectionEyebrow>Uplink</SectionEyebrow>
        <SectionTitle as="h2" size="md">
          COMMUNICATION CHANNEL
        </SectionTitle>
        <p>
          Open to opportunities, collaborations, and conversations around
          software engineering and artificial intelligence. If you have
          something worth building, my communication channels are open.
        </p>
        <SocialLinks />
      </div>

      <Card className="border-primary! border">
        <CardHeader>
          <CardTitle className="text-primary">
            <SectionTitle as="h3" size="sm">
              Have a signal? Let&apos;s establish a connection
            </SectionTitle>
          </CardTitle>
        </CardHeader>

        <CardContent>
          <ContactForm action={createContactForm} />
        </CardContent>
      </Card>
    </Bounded>
  );
};
