import Mainfooter from './components/footer';
import HomeAbout from './components/homepage/about';
import HomeLanding from './components/homepage/landing';
import ProjectLanding from './components/homepage/project';
import HomeServices from './components/homepage/services';
import Navbar from './components/navbar';

export default function HomePage() {
  return (
    <main className='home-page'>
      <Navbar />
      <HomeLanding />
      <ProjectLanding />
      <HomeAbout />
      <HomeServices />
      <Mainfooter />
    </main>
  );
}
