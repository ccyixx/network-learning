import { Layout } from '@/components/layout/Layout';
import { HeroSection } from '@/components/home/HeroSection';
import { LearningProgress } from '@/components/home/LearningProgress';
import { DailyChallenge } from '@/components/home/DailyChallenge';
import { HotCategories } from '@/components/home/HotCategories';

export const Home = () => {
  return (
    <Layout>
      <HeroSection />
      
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <DailyChallenge />
            </div>
            <div>
              <LearningProgress />
            </div>
          </div>
        </div>
      </section>
      
      <HotCategories />
    </Layout>
  );
};
