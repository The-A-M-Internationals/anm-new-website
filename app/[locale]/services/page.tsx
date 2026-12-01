import { redirect } from "next/navigation";

/** There is no stand-alone services page: the services live on the home page, so send visitors there. */
export default async function ServicesPage({ params }: { params: Promise<{ locale: string }> }) {
    const { locale } = await params;
    redirect(`/${locale}#services`);
}
