import GradientBackground from "@/components/GradientBackground";
import ButtonTwo from "@/components/ui/buttons/ButtonTwo";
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

                    <div class="relative">

                        <div class="md:flex md:items-center">

                            <div class="lg:w-[60%] xl:w-1/2 space-y-5 py-16">

                                <h1 class="text-3xl sm:text-5xl font-bold xl:text-[55px] sm:leading-[62px] tracking-tight">We are building something awesome!!</h1>

                                <div className="mt-1 sm:w-[80%]">

                                    <p className="text-xs sm:text-sm text-textColor leading-6">We’re assembling a fantastic collection of tools to help demystify finance and investments for everyone. The opportunities we are building will enhance your financial understanding, empowering you to take control of your financial future.</p>

                                </div>

                                <div className="pt-3 pb-2">
                                    <p className="text-xs font-medium">Let’s notify you when we are up</p>

                                    <div className="max-w-md relative mt-4">

                                        <input type='email' className="block w-full pl-5 pr-16 py-3.5 text-xs text-dark bg-white rounded-xl" placeholder="Enter your email" required />

                                        <div className="absolute right-3 top-2.5">
                                            <ButtonTwo type="submit" className="bg-black">
                                                Notify Me
                                            </ButtonTwo>
                                        </div>

                                    </div>

                                </div>

                            </div>

                            <div class="hidden lg:block absolute top-0 right-0 w-full lg:w-[40%] xl:w-[60%] h-full">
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