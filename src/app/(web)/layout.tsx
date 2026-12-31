import { Toaster } from 'sonner';
import { Footer } from '@/components/shared/Footer/Footer';
import { MainNav } from '@/components/shared/MainNav/MainNav';

const WebLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <>
      <MainNav />
      {children}
      <Footer />

      <Toaster richColors closeButton position="bottom-center" />
    </>
  );
};

export default WebLayout;
