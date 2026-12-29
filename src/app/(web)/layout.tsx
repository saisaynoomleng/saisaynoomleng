import { Footer } from '@/components/shared/Footer/Footer';
import { MainNav } from '@/components/shared/MainNav/MainNav';
import { Toaster } from 'sonner';

const WebLayout = ({ children }: LayoutProps<'/'>) => {
  return (
    <div className="min-h-screen">
      <MainNav />
      {children}
      <Footer />

      <Toaster richColors closeButton position="bottom-center" />
    </div>
  );
};

export default WebLayout;
