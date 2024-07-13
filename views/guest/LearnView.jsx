import Footer from "@/components/user/Footer";
import Header from "@/components/user/nav/Header";
import Container from "@/containers/Container";
import Image from "next/image";

export default function LearnView() {

    return (

        <>

            <div style={{
                background: 'linear-gradient(180deg, #F1EBFF -48.14%, #FFFFFF 167.1%)',
                width: '100%'
            }}>

                <Header />

                <Container width="max-w-5xl">

                    <div className="mx-auto text-center py-10">

                        <h1 class="text-3xl sm:text-4xl font-bold xl:text-5xl sm:leading-9 tracking-tight">Regalvest Universe, {' '} <span className='text-black/60'>Empowering access </span> {' '}
                            digital and tangible assets</h1>

                        <p className="text-xs sm:text-sm text-textColor pt-5 tracking-tight">Regalvest is shaping a new lifestyles with a focus on revolutionising real estate and digital assets trading using sustainable methods.</p>

                        <div className="mt-5 bg-primary/5 border-primary/10 rounded-xl p-3 m-auto flex items-center justify-center">
                            <Image src='/images/learn.png' width={1000} height={500} alt="Learn" className="rounded-xl" />
                        </div>

                    </div>

                </Container>

            </div>

            <Footer />

        </>

    )

}