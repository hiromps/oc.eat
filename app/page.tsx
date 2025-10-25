import dynamic from 'next/dynamic';
import Hero from '@/components/hero';

// Dynamic imports for better performance
const Profile = dynamic(() => import('@/components/profile'), {
  loading: () => <div className="py-20 bg-gray-50 min-h-[400px]" />,
});

const SocialPlatforms = dynamic(() => import('@/components/social-platforms'), {
  loading: () => <div className="py-20 min-h-[400px]" />,
});

const Gallery = dynamic(() => import('@/components/gallery'), {
  loading: () => <div className="py-20 bg-gray-50 min-h-[400px]" />,
});

const Services = dynamic(() => import('@/components/services'), {
  loading: () => <div className="py-20 min-h-[400px]" />,
});

const ContactForm = dynamic(() => import('@/components/contact-form'), {
  loading: () => <div className="py-20 min-h-[400px]" />,
});

export default function Home() {
  return (
    <>
      <Hero />
      <Profile />
      <SocialPlatforms />
      <Gallery />
      <Services />
      <ContactForm />
    </>
  );
}
