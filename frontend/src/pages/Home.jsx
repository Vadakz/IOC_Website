import Hero from "../components/Hero/Hero";
import About from "../components/About/About";
import Services from "../components/Services/Services";
import Coverage from "../components/Coverage/Coverage";
import InsightsPreview from "../components/InsightsPreview/InsightsPreview";
import WhyChoose from "../WhyChoose/WhyChoose";

export default function Home() {
    return (
        <>
            <Hero />
            <About />
            <Services />
            <Coverage />
            <InsightsPreview />
            <WhyChoose />
        </>
    );
}
