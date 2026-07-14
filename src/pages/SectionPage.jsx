import Footer from '../sections/Footer/Footer';

function SectionPage({ component: Component }) {
  return (
    <>
      <Component />
      <Footer />
    </>
  );
}

export default SectionPage;
