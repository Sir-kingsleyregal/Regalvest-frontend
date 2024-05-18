import Banner from '@/components/user/Banner';
import Header from '@/components/user/nav/Header';
import Container from '@/containers/Container';

export default function Home() {

  return (
    <>

      <Header />

      <Banner />

      <div className="bg-blue py-10">
        <Container>


        </Container>
      </div>

    </>
  );
}
