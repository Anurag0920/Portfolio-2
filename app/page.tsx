import Banner from './_components/Banner';
import AboutMe from './_components/AboutMe';
import Skills from './_components/Skills';
import ProjectList from './_components/ProjectList';
import Experiences from './_components/Experiences';
import Methodology from './_components/Methodology';
import CollaborationGateway from './_components/CollaborationGateway';

export default function Home() {
    return (
        <div className="page-">
            <Banner />
            <AboutMe />
            <Skills />
            <ProjectList />
            <Experiences />
            <Methodology />
            <CollaborationGateway />
        </div>
    );
}
