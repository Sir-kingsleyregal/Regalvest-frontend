import GradientBackground from "@/components/GradientBackground";
import Footer from "@/components/user/Footer";
import Header from "@/components/user/nav/Header";
import Container from "@/containers/Container";
import Image from "next/image";

export default function BuildingView() {

    return (

        <>

            <GradientBackground>

                <Header />

                <Container>

                    <div class="relative z-10">

                        <div class="md:flex md:items-center">

                            <div class="md:w-[60%] lg:w-1/2 space-y-7 py-20">

                                <h1 class="text-3xl sm:text-5xl font-bold xl:text-[55px] sm:leading-[62px] tracking-tight">We are building something awesome!!</h1>

                                <div className="mt-7 sm:w-[80%]">

                                    <p className="text-sm text-textColor leading-6">Lorem ipsum dolor sit amet consectetur. Euismod elementum arcu semper velit at morbi. Nibh nibh massa sagittis elementum congue mattis lectus ornare. Sagittis consequat vestibulum in auctor lobortis erat odio at adipiscing.</p>

                                </div>

                            </div>

                            <div class="absolute top-0 right-0 w-full md:w-[40%] lg:w-[60%] h-96">
                                <Image class="h-full object-cover w-full" src="/images/building.png" alt="Hero" width="765" height="570" />
                            </div>

                        </div>

                    </div>

                </Container>

            </GradientBackground>

            <Footer />

        </>

    )

}