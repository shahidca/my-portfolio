
import HeroSection from '../../components/HeroSection'
import MyProjects from '../../components/MyProjects'
import TechStack from '../../components/techStack'
import Testimonials from '../../components/Testimonials'

function HomePage() {
  return (
    <div>
        <HeroSection></HeroSection>
        <TechStack></TechStack>
        <MyProjects></MyProjects>
        <Testimonials></Testimonials>
    </div>
  )
}

export default HomePage