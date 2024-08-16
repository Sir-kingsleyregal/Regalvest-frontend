import GradientBackground from "@/components/GradientBackground";
import BreadCrumb from "@/components/user/BreadCrumb";
import Footer from "@/components/user/Footer";
import Header from "@/components/user/nav/Header";
import Container from "@/containers/Container";

export default function TermsView() {

    const breadcrumbItems = [
        { label: 'Home', href: '/' },
        { label: 'Terms & Conditions', href: '#' },
    ];

    return (
        <>

            <GradientBackground>

                <Header />

                <BreadCrumb
                    items={breadcrumbItems}
                    title="Terms and Conditions"
                    desc="Please read our terms and conditions carefully. By accessing or using our services, you agree to be bound by these terms. Our policies are designed to ensure a safe and fair experience for all users."
                />


            </GradientBackground>


            <div className="py-16 tracking-tight">

                <Container>

                    <div className="max-w-4xl">

                        <div className="mb-7">

                            <h2 className="text-2xl font-semibold mb-4">Welcome to Regal Vest</h2>

                            <p className="text-xs pb-3 leading-7 sm:leading-6">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Architecto, reiciendis repellat.</p>

                            <p className="text-xs pb-3 leading-7 sm:leading-6">Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit nesciunt, quia numquam eligendi ipsa nihil non beatae recusandae commodi nisi, culpa rem.</p>

                            <p className="text-xs leading-7 sm:leading-6">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Neque obcaecati vitae, veniam odio tenetur molestiae corrupti illo minima! Commodi repellat rerum non distinctio voluptate repellendus sunt deleniti soluta nisi ratione, fuga quam vitae ipsum facere fugit ipsam suscipit perspiciatis aliquid nulla ducimus quasi molestias quae exercitationem quaerat! Libero, voluptatum.</p>

                        </div>

                        <div className="mb-7">

                            <h2 className="text-2xl font-bold mb-4">Cookies</h2>

                            <p className="text-xs pb-3 leading-7 sm:leading-6">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ratione nisi quas doloremque voluptas repellendus culpa aut vero unde soluta enim.</p>

                            <p className="text-xs leading-7 sm:leading-6">Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam voluptatem accusamus similique eius. Nulla, inventore corporis molestias officia illum, voluptatibus asperiores fugit excepturi exercitationem, voluptatem atque deleniti ea? Libero voluptatum magni vel facere. Excepturi voluptas cupiditate vitae consequatur officia temporibus rem provident similique necessitatibus aliquam, rerum animi eius dolores quos.</p>

                        </div>

                        <div className="mb-7">

                            <h2 className="text-2xl font-bold mb-4">License</h2>

                            <p className="text-xs pb-3 leading-7 sm:leading-6">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ratione nisi quas doloremque voluptas repellendus culpa aut vero unde soluta enim.</p>

                            <ul className="text-xs  list-disc list-inside space-y-2">
                                <li>Lorem ipsum dolor sit amet.</li>
                                <li>Lorem ipsum dolor sit amet.</li>
                                <li>Lorem ipsum dolor sit amet.</li>
                                <li>Lorem ipsum dolor sit amet.</li>
                                <li>Lorem ipsum dolor sit amet.</li>
                            </ul>

                        </div>

                        <div className="mb-7">

                            <h2 className="text-2xl font-bold mb-4">Disclaimer</h2>

                            <p className="text-xs pb-3 leading-7 sm:leading-6">Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ratione nisi quas doloremque voluptas repellendus culpa aut vero unde soluta enim.</p>

                            <ul className="text-xs  list-disc list-inside space-y-2 pb-5">
                                <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur quod modi, molestias magni minus dolorum?</li>
                                <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur quod modi, molestias magni minus dolorum?</li>
                                <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur quod modi, molestias magni minus dolorum?</li>
                                <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur quod modi, molestias magni minus dolorum?</li>
                                <li>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Tenetur quod modi, molestias magni minus dolorum?</li>
                            </ul>

                            <p className="text-xs leading-7 sm:leading-6">Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam voluptatem accusamus similique eius. Nulla, inventore corporis molestias officia illum, voluptatibus asperiores fugit excepturi exercitationem, voluptatem atque deleniti ea? Libero voluptatum magni vel facere. Excepturi voluptas cupiditate vitae consequatur officia temporibus rem provident similique necessitatibus aliquam, rerum animi eius dolores quos.</p>

                        </div>

                    </div>

                </Container>

            </div>

            <Footer />

        </>
    )

}